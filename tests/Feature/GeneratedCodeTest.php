<?php

namespace Tests\Feature;

use App\Models\Item;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class GeneratedCodeTest extends TestCase
{
    use RefreshDatabase;

    public function test_item_codes_are_generated_sequentially(): void
    {
        $first = Item::create([
            'item_name' => 'Router',
            'item_type' => 'alat',
            'item_stock' => 1,
            'item_unit' => 'unit',
        ]);
        $second = Item::create([
            'item_name' => 'Switch',
            'item_type' => 'alat',
            'item_stock' => 1,
            'item_unit' => 'unit',
        ]);

        $this->assertSame('ALT-TJKT-001', $first->item_code);
        $this->assertSame('ALT-TJKT-002', $second->item_code);
    }

    public function test_transaction_codes_are_generated_sequentially(): void
    {
        $user = User::factory()->create();
        $attributes = [
            'user_id' => $user->id,
            'transaction_date' => '2026-12-17',
            'status' => 'menunggu_verifikasi',
        ];

        $first = Transaction::create($attributes);
        $second = Transaction::create($attributes);

        $this->assertSame('TRC-TJKT-001', $first->transaction_code);
        $this->assertSame('TRC-TJKT-002', $second->transaction_code);
    }

    public function test_item_routes_bind_by_item_code(): void
    {
        $item = Item::create([
            'item_name' => 'Router',
            'item_type' => 'alat',
            'item_stock' => 1,
            'item_unit' => 'unit',
        ]);

        $this->actingAs(User::factory()->admin()->create())
            ->get(route('items.show', $item))
            ->assertInertia(fn (Assert $page) => $page
                ->component('items/show')
                ->where('item.item_code', $item->item_code),
            );
    }
}
