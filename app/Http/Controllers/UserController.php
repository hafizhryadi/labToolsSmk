<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Response;

class UserController extends Controller
{
    /**
     * Display a listing of users for admin verification and management.
     */
    public function index(Request $request): Response
    {
        $status = $request->input('status', 'all');
        $role = $request->input('role', 'all');
        $search = $request->string('search')->trim()->toString();

        $users = User::query()
            ->with(['verifier:id,name'])
            ->withCount('transactions')
            ->when($status && $status !== 'all', function ($query) use ($status) {
                $query->where('account_status', $status);
            })
            ->when($role && $role !== 'all', function ($query) use ($role) {
                $query->where('role', $role);
            })
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('nomor_induk', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->orderByRaw("CASE account_status WHEN 'pending' THEN 0 WHEN 'verified' THEN 1 ELSE 2 END")
            ->latest()
            ->paginate(15)
            ->withQueryString();

        $counts = [
            'all' => User::count(),
            'pending' => User::where('account_status', 'pending')->count(),
            'verified' => User::where('account_status', 'verified')->count(),
            'rejected' => User::where('account_status', 'rejected')->count(),
        ];

        return inertia('users/index', [
            'users' => $users,
            'filters' => [
                'status' => $status,
                'role' => $role,
                'search' => $search,
            ],
            'counts' => $counts,
        ]);
    }

    /**
     * Verify / approve a newly registered user account.
     */
    public function verify(Request $request, User $user): RedirectResponse
    {
        $user->update([
            'account_status' => 'verified',
            'verified_at' => now(),
            'verified_by' => $request->user()->id,
            'rejection_reason' => null,
            'email_verified_at' => $user->email_verified_at ?? now(),
        ]);

        return back()->with('success', "Akun {$user->name} berhasil diverifikasi dan kini dapat digunakan untuk login.");
    }

    /**
     * Reject a user account registration.
     */
    public function reject(Request $request, User $user): RedirectResponse
    {
        if ($user->id === $request->user()->id) {
            return back()->with('error', 'Anda tidak dapat menolak akun Anda sendiri.');
        }

        $validated = $request->validate([
            'rejection_reason' => ['nullable', 'string', 'max:500'],
        ]);

        $user->update([
            'account_status' => 'rejected',
            'verified_at' => null,
            'verified_by' => $request->user()->id,
            'rejection_reason' => $validated['rejection_reason'] ?? null,
        ]);

        return back()->with('success', "Pendaftaran akun {$user->name} telah ditolak.");
    }

    /**
     * Update a user's role.
     */
    public function updateRole(Request $request, User $user): RedirectResponse
    {
        if ($user->id === $request->user()->id) {
            return back()->with('error', 'Anda tidak dapat mengubah peran akun Anda sendiri.');
        }

        $validated = $request->validate([
            'role' => ['required', 'string', Rule::in(['siswa', 'guru', 'admin'])],
        ]);

        $user->update([
            'role' => $validated['role'],
        ]);

        return back()->with('success', "Peran {$user->name} berhasil diperbarui menjadi {$validated['role']}.");
    }

    /**
     * Soft delete a user account.
     */
    public function destroy(Request $request, User $user): RedirectResponse
    {
        if ($user->id === $request->user()->id) {
            return back()->with('error', 'Anda tidak dapat menghapus akun yang sedang digunakan.');
        }

        $name = $user->name;
        $user->delete();

        return back()->with('success', "Pengguna {$name} berhasil dihapus.");
    }
}
