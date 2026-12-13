<?php

use App\Http\Controllers\AprioriRuleController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ItemController;
use App\Http\Controllers\LoanController;
use App\Http\Controllers\ToolController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\TransactionDetailController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

// Public Landing Page
Route::get('/', [ToolController::class, 'landing'])->name('home');

// Authenticated (User & Admin)
Route::middleware(['auth', 'verified', 'account.verified'])->group(function () {
    // Ruangan User: Katalog Alat ala E-Commerce
    Route::get('tools', [ToolController::class, 'index'])->name('tools.index');
    Route::get('tools/{item}', [ToolController::class, 'show'])->name('tools.show');
    Route::post('api/tools/recommendations', [ToolController::class, 'getRecommendationsApi'])->name('tools.recommendations.api');

    // Ruangan User: Pengajuan Peminjaman & Riwayat
    Route::get('my-loans', [LoanController::class, 'index'])->name('loans.index');
    Route::post('loans', [LoanController::class, 'store'])->name('loans.store');

    // Dashboard Redirection based on role
    Route::get('dashboard', function () {
        if (request()->user()->role !== 'admin') {
            return to_route('tools.index');
        }

        return app(DashboardController::class)->index(request());
    })->name('dashboard');
});

// Ruangan Admin Lab
Route::middleware(['auth', 'verified', 'account.verified', 'admin'])->group(function () {
    // Daftar & Verifikasi Pengguna
    Route::get('users', [UserController::class, 'index'])->name('users.index');
    Route::post('users/{user}/verify', [UserController::class, 'verify'])->name('users.verify');
    Route::post('users/{user}/reject', [UserController::class, 'reject'])->name('users.reject');
    Route::patch('users/{user}/role', [UserController::class, 'updateRole'])->name('users.update-role');
    Route::delete('users/{user}', [UserController::class, 'destroy'])->name('users.destroy');

    // Items / Alat & Bahan Praktikum
    Route::resource('items', ItemController::class);

    // Transaksi & Verifikasi Peminjaman
    Route::resource('transactions', TransactionController::class);
    Route::post('transactions/{transaction}/approve', [TransactionController::class, 'approve'])->name('transactions.approve');
    Route::post('transactions/{transaction}/reject', [TransactionController::class, 'reject'])->name('transactions.reject');
    Route::post('transactions/{transaction}/return', [TransactionController::class, 'markAsReturned'])->name('transactions.return');

    Route::resource('transaction-details', TransactionDetailController::class)
        ->parameters(['transaction-details' => 'transactionDetail']);

    // Algoritma Apriori & Prediktif Perawatan
    Route::resource('apriori-rules', AprioriRuleController::class)
        ->parameters(['apriori-rules' => 'aprioriRule']);
    Route::post('apriori-rules/calculate', [AprioriRuleController::class, 'calculate'])->name('apriori-rules.calculate');
});

require __DIR__.'/settings.php';
