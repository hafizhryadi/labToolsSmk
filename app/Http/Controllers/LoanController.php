<?php

namespace App\Http\Controllers;

use App\Models\Item;
use App\Models\Transaction;
use App\Models\TransactionDetail;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Response;

class LoanController extends Controller
{
    /**
     * Tampilkan riwayat dan status peminjaman milik user yang sedang login.
     */
    public function index(Request $request): Response
    {
        $status = $request->input('status');

        $loans = Transaction::query()
            ->where('user_id', $request->user()->id)
            ->with(['details.item'])
            ->when($status, function ($query, $status) {
                $query->where('status', $status);
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return inertia('loans/index', [
            'loans' => $loans,
            'currentStatus' => $status ?? 'all',
        ]);
    }

    /**
     * Simpan pengajuan peminjaman baru (checkout alat praktikum).
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'transaction_date' => ['required', 'date'],
            'return_date' => ['required', 'date', 'after_or_equal:transaction_date'],
            'purpose' => ['required', 'string', 'max:500'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.item_id' => ['required', 'string', 'exists:items,item_code'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
        ]);

        return DB::transaction(function () use ($validated, $request) {
            $user = User::query()
                ->lockForUpdate()
                ->findOrFail($request->user()->id);

            if ($user->isBorrowingSuspended()) {
                throw ValidationException::withMessages([
                    'borrowing' => $user->borrowingSuspensionMessage(),
                ]);
            }

            // Validasi ketersediaan stok
            foreach ($validated['items'] as $line) {
                $item = Item::findOrFail($line['item_id']);
                
                $borrowedStock = (int) DB::table('transaction_details')
                    ->join('transactions', 'transactions.transaction_code', '=', 'transaction_details.transaction_id')
                    ->where('transaction_details.item_id', $item->getKey())
                    ->whereIn('transactions.status', ['dipinjam', 'terlambat'])
                    ->whereNull('transactions.deleted_at')
                    ->sum('transaction_details.quantity');

                $availableStock = max(0, $item->item_stock - $borrowedStock);

                if ($line['quantity'] > $availableStock) {
                    return back()->with('error', "Stok untuk item '{$item->item_name}' tidak mencukupi (Tersedia: {$availableStock}).");
                }
            }

            // Buat transaksi dengan status menunggu_verifikasi
            $transaction = Transaction::create([
                'user_id' => $user->id,
                'transaction_date' => $validated['transaction_date'],
                'return_date' => $validated['return_date'],
                'status' => 'menunggu_verifikasi',
                'purpose' => $validated['purpose'],
            ]);

            foreach ($validated['items'] as $line) {
                TransactionDetail::create([
                    'transaction_id' => $transaction->getKey(),
                    'item_id' => $line['item_id'],
                    'quantity' => $line['quantity'],
                    'condition_on_borrow' => 'baik',
                ]);
            }

            return redirect()->route('loans.index')->with('success', 'Pengajuan peminjaman berhasil dikirim! Menunggu verifikasi dari admin laboratorium.');
        });
    }
}

