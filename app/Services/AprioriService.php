<?php

namespace App\Services;

use App\Models\AprioriRule;
use App\Models\Item;
use App\Models\Transaction;
use Illuminate\Support\Collection;

class AprioriService
{
    /**
     * Run Apriori algorithm on transaction history and save association rules.
     *
     * @param float $minSupport Percentage between 1 and 100 (e.g. 20 for 20%)
     * @param float $minConfidence Percentage between 1 and 100 (e.g. 50 for 50%)
     * @return array{transactions_count: int, rules_generated: int, rules: array}
     */
    public function generateRules(float $minSupport = 20.0, float $minConfidence = 50.0): array
    {
        // 1. Ambil semua transaksi yang sah (tidak termasuk ditolak atau menunggu verifikasi)
        $transactions = Transaction::query()
            ->with('details')
            ->whereIn('status', ['dipinjam', 'dikembalikan', 'terlambat'])
            ->get();

        $totalTransactions = $transactions->count();

        if ($totalTransactions === 0) {
            return [
                'transactions_count' => 0,
                'rules_generated' => 0,
                'rules' => [],
            ];
        }

        // 2. Format tiap transaksi menjadi array of item IDs unik yang terurut
        $dataset = [];
        foreach ($transactions as $tx) {
            $itemIds = $tx->details->pluck('item_id')->unique()->values()->all();
            sort($itemIds, SORT_STRING);
            if (!empty($itemIds)) {
                $dataset[] = $itemIds;
            }
        }

        $minSupportCount = ($minSupport / 100.0) * $totalTransactions;

        // 3. Frequent 1-itemsets
        $itemCounts = [];
        foreach ($dataset as $txItems) {
            foreach ($txItems as $id) {
                $itemCounts[$id] = ($itemCounts[$id] ?? 0) + 1;
            }
        }

        $allSupport = [];
        $frequentItemsets = [];

        // L1
        $currentFrequent = [];
        foreach ($itemCounts as $id => $cnt) {
            if ($cnt >= $minSupportCount) {
                $key = (string) $id;
                $currentFrequent[] = [$id];
                $allSupport[$key] = $cnt / $totalTransactions;
                $frequentItemsets[] = [
                    'items' => [$id],
                    'support' => ($cnt / $totalTransactions) * 100,
                ];
            }
        }

        $k = 2;
        while (!empty($currentFrequent) && $k <= 4) {
            $candidates = $this->generateCandidates($currentFrequent, $k);
            if (empty($candidates)) {
                break;
            }

            $currentFrequent = [];
            foreach ($candidates as $candidate) {
                $count = 0;
                foreach ($dataset as $txItems) {
                    if ($this->isSubset($candidate, $txItems)) {
                        $count++;
                    }
                }

                if ($count >= $minSupportCount) {
                    $key = implode(',', $candidate);
                    $supp = $count / $totalTransactions;
                    $allSupport[$key] = $supp;
                    $currentFrequent[] = $candidate;
                    $frequentItemsets[] = [
                        'items' => $candidate,
                        'support' => $supp * 100,
                    ];
                }
            }

            $k++;
        }

        // 4. Generate Association Rules dari frequent itemsets yang ukurannya >= 2
        $rules = [];
        foreach ($frequentItemsets as $itemsetInfo) {
            $itemset = $itemsetInfo['items'];
            if (count($itemset) < 2) {
                continue;
            }

            $subsets = $this->getAllSubsets($itemset);
            $itemsetKey = implode(',', $itemset);
            $itemsetSupport = $allSupport[$itemsetKey] ?? ($itemsetInfo['support'] / 100);

            foreach ($subsets as $antecedent) {
                $consequent = array_values(array_diff($itemset, $antecedent));
                if (empty($consequent)) {
                    continue;
                }

                sort($antecedent, SORT_STRING);
                sort($consequent, SORT_STRING);

                $antecedentKey = implode(',', $antecedent);
                $antecedentSupport = $allSupport[$antecedentKey] ?? null;

                if (!$antecedentSupport || $antecedentSupport == 0) {
                    continue;
                }

                $confidence = ($itemsetSupport / $antecedentSupport) * 100;

                if ($confidence >= $minConfidence) {
                    $consequentKey = implode(',', $consequent);
                    $consequentSupport = $allSupport[$consequentKey] ?? null;

                    $lift = ($consequentSupport && $consequentSupport > 0)
                        ? ($confidence / 100) / $consequentSupport
                        : 1.0;

                    $rules[] = [
                        'antecedent' => $antecedent,
                        'consequent' => $consequent,
                        'support' => round($itemsetSupport * 100, 2),
                        'confidence' => round($confidence, 2),
                        'lift' => round($lift, 4),
                    ];
                }
            }
        }

        // 5. Simpan ke database table apriori_rules
        AprioriRule::truncate();
        foreach ($rules as $rule) {
            AprioriRule::create($rule);
        }

        return [
            'transactions_count' => $totalTransactions,
            'rules_generated' => count($rules),
            'rules' => $rules,
        ];
    }

    /**
     * Dapatkan rekomendasi peralatan berdasarkan array item_id yang sedang dipilih/dilihat user.
     *
     * @param string[] $itemIds
     * @param int $limit
     * @return Collection<int, Item>
     */
    public function getRecommendations(array $itemIds, int $limit = 4): Collection
    {
        if (empty($itemIds)) {
            return collect();
        }

        $rules = AprioriRule::all();
        $recommendedIds = [];

        foreach ($rules as $rule) {
            $antecedent = $rule->antecedent;
            $consequent = $rule->consequent;

            // Cek jika antecedent merupakan bagian dari itemIds yang dipilih user
            if ($this->isSubset($antecedent, $itemIds)) {
                foreach ($consequent as $cid) {
                    if (!in_array($cid, $itemIds, true)) {
                        $score = ($rule->lift ?? 1) * $rule->confidence;
                        $recommendedIds[$cid] = max($recommendedIds[$cid] ?? 0, $score);
                    }
                }
            }
        }

        if (empty($recommendedIds)) {
            // Fallback: rekomendasikan item terpopuler selain yang sudah dipilih
            return Item::query()
                ->whereNotIn('item_code', $itemIds)
                ->orderBy('item_name')
                ->limit($limit)
                ->get();
        }

        arsort($recommendedIds);
        $targetIds = array_slice(array_keys($recommendedIds), 0, $limit);

        return Item::query()
            ->whereIn('item_code', $targetIds)
            ->get();
    }

    /**
     * Dapatkan insight prediktif ketersediaan & kebutuhan perawatan inventaris.
     */
    public function getPredictiveMaintenanceInsights(): array
    {
        // Hitung frekuensi peminjaman tiap alat
        $itemsWithUsage = Item::query()
            ->withCount(['transactionDetails as total_borrowed_count' => function ($query) {
                $query->whereHas('transaction', function ($q) {
                    $q->whereIn('status', ['dipinjam', 'dikembalikan', 'terlambat']);
                });
            }])
            ->get();

        $rules = AprioriRule::orderByDesc('confidence')->take(10)->get();

        $itemsById = Item::all()->keyBy('item_code');

        $insights = [];
        foreach ($rules as $rule) {
            $antNames = collect($rule->antecedent)->map(fn($id) => $itemsById[$id]->item_name ?? "Item #$id")->join(', ');
            $conNames = collect($rule->consequent)->map(fn($id) => $itemsById[$id]->item_name ?? "Item #$id")->join(', ');

            $insights[] = [
                'description' => "Peminjaman [{$antNames}] memiliki kemungkinan {$rule->confidence}% diikuti peminjaman [{$conNames}] (Lift: {$rule->lift}).",
                'support' => $rule->support,
                'confidence' => $rule->confidence,
                'lift' => $rule->lift,
                'risk' => $rule->confidence >= 80 ? 'Tinggi' : 'Sedang',
                'maintenance_action' => "Siapkan bundle dan lakukan inspeksi bersama untuk kedua kelompok alat ini.",
            ];
        }

        return [
            'high_wear_items' => $itemsWithUsage->sortByDesc('total_borrowed_count')->take(5)->values()->all(),
            'rule_insights' => $insights,
        ];
    }

    private function generateCandidates(array $frequentPrev, int $k): array
    {
        $candidates = [];
        $count = count($frequentPrev);

        for ($i = 0; $i < $count; $i++) {
            for ($j = $i + 1; $j < $count; $j++) {
                $merged = array_unique(array_merge($frequentPrev[$i], $frequentPrev[$j]));
                if (count($merged) === $k) {
                    sort($merged, SORT_STRING);
                    $key = implode(',', $merged);
                    $candidates[$key] = $merged;
                }
            }
        }

        return array_values($candidates);
    }

    private function isSubset(array $sub, array $super): bool
    {
        return empty(array_diff($sub, $super));
    }

    private function getAllSubsets(array $items): array
    {
        $subsets = [[]];
        foreach ($items as $element) {
            foreach ($subsets as $combination) {
                $subsets[] = array_merge([$element], $combination);
            }
        }

        return array_values(array_filter($subsets, function ($subset) use ($items) {
            return !empty($subset) && count($subset) < count($items);
        }));
    }
}

