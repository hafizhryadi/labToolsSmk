<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\TransactionDetail;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;

class TransactionController extends Controller
{
    /**
     * Display a listing of the resource with filters.
     */
    public function index(Request $request)
    {
        $status = $request->input('status');
        $search = $request->string('search')->trim()->toString();

        $transactions = Transaction::query()
            ->with(['user', 'details.item'])
            ->when($status && $status !== 'all', function ($query) use ($status) {
                $query->where('status', $status);
            })
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('transaction_code', 'like', "%{$search}%")
                        ->orWhere('purpose', 'like', "%{$search}%")
                        ->orWhereHas('user', function ($uq) use ($search) {
                            $uq->where('name', 'like', "%{$search}%")
                                ->orWhere('nomor_induk', 'like', "%{$search}%");
                        })
                        ->orWhereHas('details.item', function ($iq) use ($search) {
                            $iq->where('item_name', 'like', "%{$search}%")
                                ->orWhere('item_code', 'like', "%{$search}%");
                        });
                });
            })
            ->latest()
            ->paginate(15)
            ->withQueryString();

        $counts = [
            'all' => Transaction::count(),
            'menunggu_verifikasi' => Transaction::where('status', 'menunggu_verifikasi')->count(),
            'dipinjam' => Transaction::where('status', 'dipinjam')->count(),
            'dikembalikan' => Transaction::where('status', 'dikembalikan')->count(),
            'ditolak' => Transaction::where('status', 'ditolak')->count(),
        ];

        return $request->expectsJson()
            ? response()->json($transactions)
            : inertia('transactions/index', [
                'transactions' => $transactions,
                'filters' => [
                    'status' => $status ?? 'all',
                    'search' => $search,
                ],
                'counts' => $counts,
            ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $users = User::query()->orderBy('name')->get(['id', 'name', 'nomor_induk', 'role']);

        return $request->expectsJson()
            ? response()->json(['users' => $users])
            : inertia('transactions/create', ['users' => $users]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): Response
    {
        $data = $request->validate([
            'user_id' => ['required', 'integer', Rule::exists('users', 'id')->whereNull('deleted_at')],
            'transaction_date' => ['required', 'date'],
            'return_date' => ['nullable', 'date', 'after_or_equal:transaction_date'],
            'actual_return_date' => ['nullable', 'date', 'after_or_equal:transaction_date'],
            'status' => ['required', Rule::in(['menunggu_verifikasi', 'dipinjam', 'dikembalikan', 'ditolak', 'terlambat'])],
            'purpose' => ['nullable', 'string', 'max:500'],
            'admin_notes' => ['nullable', 'string', 'max:500'],
        ]);

        $transaction = DB::transaction(function () use ($data) {
            if (in_array($data['status'], ['menunggu_verifikasi', 'dipinjam', 'terlambat'], true)) {
                $user = User::query()
                    ->lockForUpdate()
                    ->whereKey($data['user_id'])
                    ->firstOrFail();

                if ($user->isBorrowingSuspended()) {
                    throw ValidationException::withMessages([
                        'user_id' => $user->borrowingSuspensionMessage(),
                    ]);
                }
            }

            $transaction = Transaction::create($data);
            $actualReturnDate = $data['actual_return_date'] ?? null;

            if ($data['status'] === 'dikembalikan' && $actualReturnDate !== null) {
                $this->suspendBorrowerForLateReturn(
                    $transaction,
                    Carbon::now(),
                    $actualReturnDate,
                );
            }

            return $transaction;
        });

        return $request->expectsJson()
            ? response()->json($transaction->load('user'), 201)
            : redirect()->route('transactions.index')->with('success', 'Transaksi berhasil dibuat.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, Transaction $transaction)
    {
        $transaction->load(['user', 'details.item']);

        return $request->expectsJson()
            ? response()->json($transaction)
            : inertia('transactions/show', ['transaction' => $transaction]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Transaction $transaction)
    {
        $users = User::query()->orderBy('name')->get(['id', 'name', 'nomor_induk', 'role']);
        $transaction->load(['details.item']);

        return $request->expectsJson()
            ? response()->json(['transaction' => $transaction, 'users' => $users])
            : inertia('transactions/edit', ['transaction' => $transaction, 'users' => $users]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Transaction $transaction): Response
    {
        $data = $request->validate([
            'user_id' => ['required', 'integer', Rule::exists('users', 'id')->whereNull('deleted_at')],
            'transaction_date' => ['required', 'date'],
            'return_date' => ['nullable', 'date', 'after_or_equal:transaction_date'],
            'actual_return_date' => ['nullable', 'date', 'after_or_equal:transaction_date'],
            'status' => ['required', Rule::in(['menunggu_verifikasi', 'dipinjam', 'dikembalikan', 'ditolak', 'terlambat'])],
            'purpose' => ['nullable', 'string', 'max:500'],
            'admin_notes' => ['nullable', 'string', 'max:500'],
        ]);

        DB::transaction(function () use ($data, $transaction) {
            $isReturningLoan = $data['status'] === 'dikembalikan'
                && in_array($transaction->status, ['dipinjam', 'terlambat'], true);

            if (in_array($data['status'], ['menunggu_verifikasi', 'dipinjam', 'terlambat'], true)) {
                $user = User::query()
                    ->lockForUpdate()
                    ->whereKey($data['user_id'])
                    ->firstOrFail();
                $isExistingRequestForUser = $transaction->user_id === $user->id
                    && in_array($transaction->status, ['menunggu_verifikasi', 'dipinjam', 'terlambat'], true);

                if ($user->isBorrowingSuspended() && ! $isExistingRequestForUser) {
                    throw ValidationException::withMessages([
                        'user_id' => $user->borrowingSuspensionMessage(),
                    ]);
                }
            }

            $returnedAt = Carbon::now();
            $actualReturnDate = $data['actual_return_date'] ?? $returnedAt->toDateString();
            if ($isReturningLoan) {
                $data['actual_return_date'] = $actualReturnDate;
            }

            $transaction->update($data);

            if ($isReturningLoan) {
                $this->suspendBorrowerForLateReturn(
                    $transaction,
                    $returnedAt,
                    $actualReturnDate,
                );
            }
        });

        return $request->expectsJson()
            ? response()->json($transaction->fresh()->load('user'))
            : redirect()->route('transactions.index')->with('success', 'Transaksi berhasil diperbarui.');
    }

    /**
     * Verifikasi / Setujui peminjaman alat (Status: menunggu_verifikasi -> dipinjam).
     */
    public function approve(Request $request, Transaction $transaction)
    {
        if ($transaction->status !== 'menunggu_verifikasi') {
            return back()->with('error', 'Transaksi ini tidak dalam status menunggu verifikasi.');
        }

        $transaction->update([
            'status' => 'dipinjam',
            'admin_notes' => $request->input('admin_notes', 'Disetujui oleh admin laboratorium.'),
        ]);

        return back()->with('success', 'Pengajuan peminjaman berhasil diverifikasi dan disetujui.');
    }

    /**
     * Tolak pengajuan peminjaman.
     */
    public function reject(Request $request, Transaction $transaction)
    {
        if ($transaction->status !== 'menunggu_verifikasi') {
            return back()->with('error', 'Transaksi ini tidak dalam status menunggu verifikasi.');
        }

        $transaction->update([
            'status' => 'ditolak',
            'admin_notes' => $request->input('admin_notes', 'Ditolak oleh admin laboratorium.'),
        ]);

        return back()->with('success', 'Pengajuan peminjaman telah ditolak.');
    }

    /**
     * Konfirmasi pengembalian alat (Status: dipinjam -> dikembalikan).
     */
    public function markAsReturned(Request $request, Transaction $transaction): Response
    {
        if (!in_array($transaction->status, ['dipinjam', 'terlambat'], true)) {
            return back()->with('error', 'Transaksi ini belum/tidak berstatus dipinjam.');
        }

        $returnedAt = Carbon::now();
        DB::transaction(function () use ($request, $transaction, $returnedAt) {
            $transaction->update([
                'status' => 'dikembalikan',
                'actual_return_date' => $returnedAt->toDateString(),
                'admin_notes' => $request->input('admin_notes', 'Peralatan telah dikembalikan.'),
            ]);

            $this->suspendBorrowerForLateReturn(
                $transaction,
                $returnedAt,
                $returnedAt->toDateString(),
            );

            // Jika ada info kondisi pengembalian per item detail
            if ($request->has('details') && is_array($request->input('details'))) {
                foreach ($request->input('details') as $detailData) {
                    if (isset($detailData['id'])) {
                        TransactionDetail::where('id', $detailData['id'])
                            ->where('transaction_id', $transaction->getKey())
                            ->update([
                                'condition_on_return' => $detailData['condition_on_return'] ?? 'baik',
                                'note' => $detailData['note'] ?? null,
                            ]);
                    }
                }
            }
        });

        return back()->with('success', 'Peralatan berhasil dikonfirmasi pengembaliannya.');
    }

    private function suspendBorrowerForLateReturn(
        Transaction $transaction,
        Carbon $recordedAt,
        string $actualReturnDate,
    ): void {
        if (
            $transaction->return_date === null
            || ! Carbon::parse($actualReturnDate)->greaterThan(Carbon::parse($transaction->return_date))
        ) {
            return;
        }

        $user = User::query()
            ->lockForUpdate()
            ->whereKey($transaction->user_id)
            ->firstOrFail();

        if (! in_array($user->role, ['siswa', 'guru'], true)) {
            return;
        }

        $suspendedUntil = $recordedAt->copy()->addHours(72);

        if ($user->borrowing_suspended_until?->greaterThan($suspendedUntil)) {
            $suspendedUntil = $user->borrowing_suspended_until;
        }

        $user->forceFill([
            'borrowing_suspended_until' => $suspendedUntil,
        ])->save();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Transaction $transaction): Response
    {
        $transaction->delete();

        return $request->expectsJson()
            ? response()->noContent()
            : redirect()->route('transactions.index')->with('success', 'Transaksi berhasil dihapus.');
    }
}
