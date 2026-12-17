<?php

namespace App\Http\Controllers;

use App\Models\Item;
use App\Models\Transaction;
use App\Services\AprioriService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Response;

class ToolController extends Controller
{
    private const AVAILABLE_STOCK_EXPRESSION = <<<'SQL'
        (items.item_stock - (
            select coalesce(sum(transaction_details.quantity), 0)
            from transaction_details
            inner join transactions on transactions.transaction_code = transaction_details.transaction_id
            where transaction_details.item_id = items.item_code
              and transactions.status in ('dipinjam', 'terlambat')
              and transactions.deleted_at is null
        )) as available_stock
        SQL;

    public function __construct(
        protected AprioriService $aprioriService
    ) {}

    /**
     * Display the public landing page with a complete tool catalog and smart search for quick borrowing.
     */
    public function landing(): Response
    {
        $allTools = $this->availableItems()
            ->orderBy('item_name')
            ->get()
            ->map(fn (Item $item) => $this->present($item));

        $stats = [
            'totalTools' => $allTools->count(),
            'availableCount' => $allTools->where('available_stock', '>', 0)->count(),
            'transactionsCount' => Transaction::count(),
        ];

        return inertia('welcome', [
            'tools' => $allTools->values()->all(),
            'stats' => $stats,
        ]);
    }

    /**
     * Display the tool catalogue with current availability.
     */
    public function index(Request $request): Response
    {
        $items = $this->availableItems()
            ->when($request->string('search')->trim()->isNotEmpty(), function (Builder $query) use ($request) {
                $search = $request->string('search')->trim()->toString();

                $query->where(function (Builder $query) use ($search) {
                    $query->where('item_name', 'like', "%{$search}%")
                        ->orWhere('item_code', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('type') && in_array($request->input('type'), ['alat', 'bahan'], true), function (Builder $query) use ($request) {
                $query->where('item_type', $request->input('type'));
            })
            ->when($request->input('availability') === 'available', fn (Builder $query) => $query->having('available_stock', '>', 0))
            ->when($request->input('availability') === 'empty', fn (Builder $query) => $query->having('available_stock', '=', 0))
            ->orderBy($request->input('sort') === 'stock' ? 'available_stock' : 'item_name')
            ->paginate(12)
            ->withQueryString()
            ->through(fn (Item $item) => $this->present($item));

        return inertia('tools/index', [
            'items' => $items,
            'filters' => [
                'search' => $request->input('search', ''),
                'type' => $request->input('type', ''),
                'availability' => $request->input('availability', ''),
                'sort' => $request->input('sort', 'name'),
            ],
        ]);
    }

    /**
     * Display one tool, its current availability, and intelligent Apriori recommendations.
     */
    public function show(Item $item): Response
    {
        $itemWithStock = $this->availableItems()
            ->whereKey($item->getKey())
            ->firstOrFail();

        // Rekomendasi berdasarkan pola peminjaman Apriori
        $recommendedItems = $this->aprioriService->getRecommendations([$item->getKey()], 4);
        $recommendedPresented = $recommendedItems->map(function (Item $rec) {
            $recWithStock = $this->availableItems()->whereKey($rec->getKey())->first();
            return $recWithStock ? $this->present($recWithStock) : $this->present($rec);
        });

        return inertia('tools/show', [
            'item' => $this->present($itemWithStock),
            'recommendations' => $recommendedPresented,
        ]);
    }

    /**
     * Endpoint API untuk mendapatkan rekomendasi Apriori saat user memilih item di keranjang pinjam (Cart).
     */
    public function getRecommendationsApi(Request $request)
    {
        $validated = $request->validate([
            'item_ids' => ['required', 'array'],
            'item_ids.*' => ['required', 'string', 'exists:items,item_code'],
        ]);
        $recommended = $this->aprioriService->getRecommendations($validated['item_ids'], 4);

        $result = $recommended->map(function (Item $rec) {
            $recWithStock = $this->availableItems()->whereKey($rec->getKey())->first();
            return $recWithStock ? $this->present($recWithStock) : $this->present($rec);
        });

        return response()->json($result);
    }

    /**
     * Add the current availability as a computed select.
     *
     * @return Builder<Item>
     */
    private function availableItems(): Builder
    {
        $borrowedStock = DB::table('transaction_details')
            ->join('transactions', 'transactions.transaction_code', '=', 'transaction_details.transaction_id')
            ->whereColumn('transaction_details.item_id', 'items.item_code')
            ->whereIn('transactions.status', ['dipinjam', 'terlambat'])
            ->whereNull('transactions.deleted_at')
            ->selectRaw('coalesce(sum(transaction_details.quantity), 0)');

        return Item::query()
            ->select('items.*')
            ->selectSub($borrowedStock, 'borrowed_stock')
            ->selectRaw(self::AVAILABLE_STOCK_EXPRESSION);
    }

    /**
     * Return the stable shape consumed by the tool pages.
     *
     * @return array<string, mixed>
     */
    private function present(Item $item): array
    {
        $availableStock = max(0, (int) $item->getAttribute('available_stock'));

        return [
            'id' => $item->getKey(),
            'item_code' => $item->item_code,
            'item_name' => $item->item_name,
            'item_type' => $item->item_type,
            'item_stock' => (int) $item->item_stock,
            'borrowed_stock' => (int) $item->getAttribute('borrowed_stock'),
            'available_stock' => $availableStock,
            'item_unit' => $item->item_unit,
            'description' => $item->description,
            'condition' => $item->condition ?? 'baik',
            'availability' => $availableStock > 0 ? 'Tersedia' : 'Habis',
            'image_url' => $item->image_url,
        ];
    }
}
