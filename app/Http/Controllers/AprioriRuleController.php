<?php

namespace App\Http\Controllers;

use App\Models\AprioriRule;
use App\Models\Item;
use App\Services\AprioriService;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AprioriRuleController extends Controller
{
    public function __construct(
        protected AprioriService $aprioriService
    ) {}

    /**
     * Display a listing of the Apriori rules with human-readable item names and predictive maintenance insights.
     */
    public function index(Request $request)
    {
        $itemsById = Item::withTrashed()->get()->keyBy('item_code');

        $rulesQuery = AprioriRule::query()
            ->orderByDesc('confidence')
            ->orderByDesc('support');

        $rules = $rulesQuery->paginate(15)->withQueryString();

        // Transform antecedent and consequent IDs to item names for rich UI
        $rules->getCollection()->transform(function ($rule) use ($itemsById) {
            $rule->antecedent_items = collect($rule->antecedent)->map(function ($id) use ($itemsById) {
                return $itemsById->get($id)?->item_name ?? "Item #{$id}";
            })->all();

            $rule->consequent_items = collect($rule->consequent)->map(function ($id) use ($itemsById) {
                return $itemsById->get($id)?->item_name ?? "Item #{$id}";
            })->all();

            return $rule;
        });

        $insights = $this->aprioriService->getPredictiveMaintenanceInsights();

        return $request->expectsJson()
            ? response()->json(['rules' => $rules, 'insights' => $insights])
            : inertia('apriori-rules/index', [
                'rules' => $rules,
                'insights' => $insights,
            ]);
    }

    /**
     * Trigger recalculation / mining of Apriori association rules.
     */
    public function calculate(Request $request)
    {
        $request->validate([
            'min_support' => ['nullable', 'numeric', 'min:1', 'max:100'],
            'min_confidence' => ['nullable', 'numeric', 'min:1', 'max:100'],
        ]);

        $minSupport = (float) $request->input('min_support', 15.0);
        $minConfidence = (float) $request->input('min_confidence', 40.0);

        $result = $this->aprioriService->generateRules($minSupport, $minConfidence);

        return redirect()->route('apriori-rules.index')->with(
            'success',
            "Algoritma Apriori berhasil dijalankan! Menghasilkan {$result['rules_generated']} aturan asosiasi dari {$result['transactions_count']} transaksi."
        );
    }

    /**
     * Store a manually created rule if needed.
     */
    public function store(Request $request): Response
    {
        $rule = AprioriRule::create($request->validate([
            'antecedent' => ['required', 'array'],
            'consequent' => ['required', 'array'],
            'support' => ['required', 'numeric', 'between:0,100'],
            'confidence' => ['required', 'numeric', 'between:0,100'],
            'lift' => ['nullable', 'numeric', 'min:0'],
        ]));

        return $request->expectsJson()
            ? response()->json($rule, 201)
            : redirect()->route('apriori-rules.index')->with('success', 'Aturan Apriori berhasil disimpan.');
    }

    /**
     * Remove the specified rule from storage.
     */
    public function destroy(Request $request, AprioriRule $aprioriRule): Response
    {
        $aprioriRule->delete();

        return $request->expectsJson()
            ? response()->noContent()
            : redirect()->route('apriori-rules.index')->with('success', 'Aturan Apriori berhasil dihapus.');
    }
}
