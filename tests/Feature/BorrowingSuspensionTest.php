<?php

namespace Tests\Feature;

use App\Models\Item;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class BorrowingSuspensionTest extends TestCase
{
    use RefreshDatabase;

    public function test_late_return_suspends_students_and_teachers_for_72_hours(): void
    {
        $returnedAt = Carbon::parse('2026-12-04 10:00:00');
        $this->travelTo($returnedAt);
        $admin = User::factory()->admin()->create();

        foreach (['siswa', 'guru'] as $role) {
            $borrower = User::factory()->create(['role' => $role]);
            $transaction = $this->createTransaction($borrower, [
                'return_date' => '2026-12-03',
            ]);

            $this->actingAs($admin)
                ->from(route('transactions.index'))
                ->post(route('transactions.return', $transaction))
                ->assertRedirect(route('transactions.index'));

            $this->assertSame(
                $returnedAt->copy()->addHours(72)->timestamp,
                $borrower->fresh()->borrowing_suspended_until->timestamp,
            );
        }
    }

    public function test_on_time_return_does_not_suspend_borrower(): void
    {
        $this->travelTo(Carbon::parse('2026-12-04 10:00:00'));
        $borrower = User::factory()->create(['role' => 'siswa']);
        $transaction = $this->createTransaction($borrower, [
            'return_date' => '2026-12-04',
        ]);

        $this->actingAs(User::factory()->admin()->create())
            ->post(route('transactions.return', $transaction));

        $this->assertNull($borrower->fresh()->borrowing_suspended_until);
    }

    public function test_a_late_return_does_not_shorten_an_existing_suspension(): void
    {
        $this->travelTo(Carbon::parse('2026-12-04 10:00:00'));
        $suspendedUntil = Carbon::now()->addDays(5);
        $borrower = User::factory()->create(['role' => 'guru']);
        $borrower->forceFill(['borrowing_suspended_until' => $suspendedUntil])->save();
        $transaction = $this->createTransaction($borrower, [
            'return_date' => '2026-12-03',
        ]);

        $this->actingAs(User::factory()->admin()->create())
            ->post(route('transactions.return', $transaction));

        $this->assertSame(
            $suspendedUntil->timestamp,
            $borrower->fresh()->borrowing_suspended_until->timestamp,
        );
    }

    public function test_editing_a_loan_as_returned_also_suspends_a_late_borrower(): void
    {
        $returnedAt = Carbon::parse('2026-12-04 10:00:00');
        $this->travelTo($returnedAt);
        $borrower = User::factory()->create(['role' => 'guru']);
        $transaction = $this->createTransaction($borrower, [
            'return_date' => '2026-12-03',
        ]);

        $response = $this->actingAs(User::factory()->admin()->create())
            ->from(route('transactions.edit', $transaction))
            ->put(route('transactions.update', $transaction), [
                'user_id' => $borrower->id,
                'transaction_date' => '2026-12-01',
                'return_date' => '2026-12-03',
                'actual_return_date' => null,
                'status' => 'dikembalikan',
            ]);

        $response->assertRedirect(route('transactions.index'));
        $this->assertSame(
            $returnedAt->copy()->addHours(72)->timestamp,
            $borrower->fresh()->borrowing_suspended_until->timestamp,
        );
        $this->assertSame('2026-12-04', $transaction->fresh()->actual_return_date->format('Y-m-d'));
    }

    public function test_suspended_borrower_cannot_submit_a_new_loan(): void
    {
        $borrower = User::factory()->create([
            'role' => 'siswa',
            'borrowing_suspended_until' => now()->addHours(12),
        ]);
        $item = $this->createItem();

        $response = $this->actingAs($borrower)
            ->from(route('tools.index'))
            ->post(route('loans.store'), [
                'transaction_date' => now()->toDateString(),
                'return_date' => now()->addDay()->toDateString(),
                'purpose' => 'Praktik jaringan',
                'items' => [
                    ['item_id' => $item->id, 'quantity' => 1],
                ],
            ]);

        $response->assertRedirect(route('tools.index'));
        $response->assertSessionHasErrors('borrowing');
        $this->assertDatabaseMissing('transactions', ['user_id' => $borrower->id]);
    }

    public function test_borrowing_is_allowed_after_suspension_expires(): void
    {
        $this->travelTo(Carbon::parse('2026-12-04 10:00:00'));
        $borrower = User::factory()->create([
            'role' => 'guru',
            'borrowing_suspended_until' => now(),
        ]);
        $item = $this->createItem();

        $response = $this->actingAs($borrower)
            ->post(route('loans.store'), [
                'transaction_date' => now()->toDateString(),
                'return_date' => now()->addDay()->toDateString(),
                'purpose' => 'Praktik jaringan',
                'items' => [
                    ['item_id' => $item->id, 'quantity' => 1],
                ],
            ]);

        $response->assertRedirect(route('loans.index'));
        $this->assertDatabaseHas('transactions', [
            'user_id' => $borrower->id,
            'status' => 'menunggu_verifikasi',
        ]);
    }

    public function test_suspension_status_is_shared_with_borrowing_pages(): void
    {
        $this->travelTo(Carbon::parse('2026-12-04 10:00:00'));
        $suspendedUntil = Carbon::parse('2026-12-07 10:00:00');
        $borrower = User::factory()->create([
            'role' => 'siswa',
            'borrowing_suspended_until' => $suspendedUntil,
        ]);

        $this->actingAs($borrower)
            ->get(route('tools.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('borrowingSuspension.active', true)
                ->where('borrowingSuspension.until', $suspendedUntil->toIso8601String()),
            );
    }

    public function test_admin_cannot_create_a_new_transaction_for_a_suspended_borrower(): void
    {
        $borrower = User::factory()->create([
            'role' => 'siswa',
            'borrowing_suspended_until' => now()->addHours(12),
        ]);

        $response = $this->actingAs(User::factory()->admin()->create())
            ->from(route('transactions.create'))
            ->post(route('transactions.store'), [
                'user_id' => $borrower->id,
                'transaction_date' => now()->toDateString(),
                'return_date' => now()->addDay()->toDateString(),
                'status' => 'dipinjam',
            ]);

        $response->assertRedirect(route('transactions.create'));
        $response->assertSessionHasErrors('user_id');
        $this->assertDatabaseMissing('transactions', ['user_id' => $borrower->id]);
    }

    public function test_existing_pending_request_can_still_be_approved_during_suspension(): void
    {
        $borrower = User::factory()->create([
            'role' => 'guru',
            'borrowing_suspended_until' => now()->addHours(12),
        ]);
        $transaction = $this->createTransaction($borrower, [
            'status' => 'menunggu_verifikasi',
        ]);

        $response = $this->actingAs(User::factory()->admin()->create())
            ->post(route('transactions.approve', $transaction));

        $response->assertRedirect();
        $this->assertDatabaseHas('transactions', [
            'transaction_code' => $transaction->transaction_code,
            'status' => 'dipinjam',
        ]);
    }

    public function test_admin_cannot_reassign_an_existing_transaction_to_a_suspended_borrower(): void
    {
        $originalBorrower = User::factory()->create(['role' => 'siswa']);
        $suspendedBorrower = User::factory()->create([
            'role' => 'guru',
            'borrowing_suspended_until' => now()->addHours(12),
        ]);
        $transaction = $this->createTransaction($originalBorrower, [
            'status' => 'dikembalikan',
        ]);

        $response = $this->actingAs(User::factory()->admin()->create())
            ->from(route('transactions.edit', $transaction))
            ->put(route('transactions.update', $transaction), [
                'user_id' => $suspendedBorrower->id,
                'transaction_date' => now()->subDays(2)->toDateString(),
                'return_date' => now()->addDay()->toDateString(),
                'actual_return_date' => null,
                'status' => 'dipinjam',
            ]);

        $response->assertRedirect(route('transactions.edit', $transaction));
        $response->assertSessionHasErrors('user_id');
        $this->assertDatabaseHas('transactions', [
            'transaction_code' => $transaction->transaction_code,
            'user_id' => $originalBorrower->id,
            'status' => 'dikembalikan',
        ]);
    }

    private function createTransaction(User $borrower, array $attributes = []): Transaction
    {
        return Transaction::create(array_merge([
            'user_id' => $borrower->id,
            'transaction_date' => '2026-12-01',
            'return_date' => '2026-12-10',
            'status' => 'dipinjam',
        ], $attributes));
    }

    private function createItem(): Item
    {
        return Item::create([
            'item_code' => 'ALT-'.fake()->unique()->numerify('###'),
            'item_name' => 'Multimeter',
            'item_type' => 'alat',
            'item_stock' => 2,
            'item_unit' => 'unit',
        ]);
    }
}
