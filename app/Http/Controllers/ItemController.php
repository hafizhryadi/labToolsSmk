<?php

namespace App\Http\Controllers;

use App\Models\Item;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use RuntimeException;
use Symfony\Component\HttpFoundation\Response;

class ItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = $request->string('search')->trim()->toString();
        $condition = $request->input('condition');
        $type = $request->input('type');

        $items = Item::query()
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('item_name', 'like', "%{$search}%")
                        ->orWhere('item_code', 'like', "%{$search}%");
                });
            })
            ->when($type && $type !== 'all', function ($query) use ($type) {
                $query->where('item_type', $type);
            })
            ->when($condition && $condition !== 'all', function ($query) use ($condition) {
                if ($condition === 'perawatan') {
                    $query->whereIn('condition', ['butuh_perawatan', 'rusak_ringan']);
                } else {
                    $query->where('condition', $condition);
                }
            })
            ->latest()
            ->paginate(15)
            ->withQueryString();

        $counts = [
            'all' => Item::count(),
            'alat' => Item::where('item_type', 'alat')->count(),
            'bahan' => Item::where('item_type', 'bahan')->count(),
            'perawatan' => Item::whereIn('condition', ['butuh_perawatan', 'rusak_ringan'])->count(),
        ];

        return $request->expectsJson()
            ? response()->json($items)
            : inertia('items/index', [
                'items' => $items,
                'filters' => [
                    'search' => $search,
                    'type' => $type ?? 'all',
                    'condition' => $condition ?? 'all',
                ],
                'counts' => $counts,
            ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        return $request->expectsJson()
            ? response()->json(['item' => null])
            : inertia('items/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): Response
    {
        $data = $request->validate([
            'item_code' => ['required', 'string', 'max:255', 'unique:items,item_code'],
            'item_name' => ['required', 'string', 'max:255'],
            'item_type' => ['required', Rule::in(['alat', 'bahan'])],
            'item_stock' => ['required', 'integer', 'min:0'],
            'item_unit' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'condition' => ['nullable', Rule::in(['baik', 'rusak_ringan', 'butuh_perawatan'])],
            'last_maintenance_date' => ['nullable', 'date'],
            'image' => ['nullable', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
        ]);

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('items', config('filesystems.image_disk'));

            if ($imagePath === false) {
                throw new RuntimeException('Gambar peralatan gagal disimpan.');
            }

            $data['image_path'] = $imagePath;
        }

        unset($data['image']);

        $item = Item::create($data);

        return $request->expectsJson()
            ? response()->json($item, 201)
            : redirect()->route('items.index')->with('success', 'Peralatan berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, Item $item)
    {
        $item->load(['transactionDetails.transaction.user']);

        return $request->expectsJson()
            ? response()->json($item)
            : inertia('items/show', ['item' => $item]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Item $item)
    {
        return $request->expectsJson()
            ? response()->json($item)
            : inertia('items/edit', ['item' => $item]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Item $item): Response
    {
        $data = $request->validate([
            'item_code' => ['required', 'string', 'max:255', Rule::unique('items', 'item_code')->ignore($item)],
            'item_name' => ['required', 'string', 'max:255'],
            'item_type' => ['required', Rule::in(['alat', 'bahan'])],
            'item_stock' => ['required', 'integer', 'min:0'],
            'item_unit' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'condition' => ['nullable', Rule::in(['baik', 'rusak_ringan', 'butuh_perawatan'])],
            'last_maintenance_date' => ['nullable', 'date'],
        ]);

        $item->update($data);

        return $request->expectsJson()
            ? response()->json($item->fresh())
            : redirect()->route('items.index')->with('success', 'Data peralatan berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Item $item): Response
    {
        $item->delete();

        return $request->expectsJson()
            ? response()->noContent()
            : redirect()->route('items.index')->with('success', 'Peralatan berhasil dihapus.');
    }
}
