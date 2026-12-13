<?php

namespace App\Http\Controllers;

use App\Models\AprioriRule;
use App\Models\Item;
use App\Models\Transaction;
use App\Models\User;
use App\Services\AprioriService;
use Illuminate\Http\Request;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        protected AprioriService $aprioriService
    ) {}

    public function index(Request $request): Response
    {
        $stats = [
            'total_items' => Item::count(),
            'total_stock' => (int) Item::sum('item_stock'),
            'pending_verifications' => Transaction::where('status', 'menunggu_verifikasi')->count(),
            'active_loans' => Transaction::where('status', 'dipinjam')->count(),
            'returned_loans' => Transaction::where('status', 'dikembalikan')->count(),
            'items_maintenance' => Item::where('condition', 'butuh_perawatan')->count(),
            'apriori_rules_count' => AprioriRule::count(),
            'total_users' => User::count(),
            'pending_users' => User::where('account_status', 'pending')->count(),
        ];

        $pendingTransactions = Transaction::query()
            ->with(['user', 'details.item'])
            ->where('status', 'menunggu_verifikasi')
            ->latest()
            ->take(5)
            ->get();

        $activeTransactions = Transaction::query()
            ->with(['user', 'details.item'])
            ->where('status', 'dipinjam')
            ->latest()
            ->take(5)
            ->get();

        $pendingUsers = User::query()
            ->where('account_status', 'pending')
            ->latest()
            ->take(5)
            ->get(['id', 'name', 'nomor_induk', 'email', 'role', 'created_at']);

        $insights = $this->aprioriService->getPredictiveMaintenanceInsights();

        return inertia('dashboard', [
            'stats' => $stats,
            'pendingTransactions' => $pendingTransactions,
            'activeTransactions' => $activeTransactions,
            'pendingUsers' => $pendingUsers,
            'insights' => $insights,
        ]);
    }
}

