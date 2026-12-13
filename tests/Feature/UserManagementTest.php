<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_non_admin_cannot_access_users_management(): void
    {
        $siswa = User::factory()->create(['role' => 'siswa']);

        $this->actingAs($siswa)
            ->get(route('users.index'))
            ->assertForbidden();
    }

    public function test_admin_can_view_and_verify_pending_user(): void
    {
        $admin = User::factory()->admin()->create();
        $pendingUser = User::factory()->pendingVerification()->create([
            'email' => 'pending@example.com',
        ]);

        $this->actingAs($admin)
            ->get(route('users.index'))
            ->assertOk();

        $this->actingAs($admin)
            ->post(route('users.verify', $pendingUser))
            ->assertRedirect();

        $pendingUser->refresh();
        $this->assertSame('verified', $pendingUser->account_status);
        $this->assertNotNull($pendingUser->verified_at);
        $this->assertSame($admin->id, $pendingUser->verified_by);

        // Verified user can now log in
        $this->post(route('logout'));
        $this->post(route('login.store'), [
            'email' => 'pending@example.com',
            'password' => 'password',
        ])->assertRedirect(route('dashboard', absolute: false));

        $this->assertAuthenticatedAs($pendingUser);
    }

    public function test_admin_can_reject_pending_user(): void
    {
        $admin = User::factory()->admin()->create();
        $pendingUser = User::factory()->pendingVerification()->create([
            'email' => 'rejected@example.com',
        ]);

        $this->actingAs($admin)
            ->post(route('users.reject', $pendingUser), [
                'rejection_reason' => 'NIS tidak ditemukan',
            ])
            ->assertRedirect();

        $pendingUser->refresh();
        $this->assertSame('rejected', $pendingUser->account_status);
        $this->assertSame('NIS tidak ditemukan', $pendingUser->rejection_reason);

        // Rejected user cannot log in
        $this->post(route('logout'));
        $this->post(route('login.store'), [
            'email' => 'rejected@example.com',
            'password' => 'password',
        ])->assertSessionHasErrors('email');

        $this->assertGuest();
    }
}
