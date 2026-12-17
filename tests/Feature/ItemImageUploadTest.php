<?php

namespace Tests\Feature;

use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ItemImageUploadTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_an_item_with_an_image(): void
    {
        $imageDisk = config('filesystems.image_disk');
        Storage::fake($imageDisk);

        $response = $this->actingAs(User::factory()->admin()->create())
            ->post(route('items.store'), [
                'item_name' => 'Multimeter',
                'item_type' => 'alat',
                'item_stock' => 1,
                'item_unit' => 'unit',
                'condition' => 'baik',
                'image' => UploadedFile::fake()->image('multimeter.png'),
            ]);

        $response->assertRedirect(route('items.index'));

        $item = Item::query()->where('item_name', 'Multimeter')->firstOrFail();

        $this->assertSame('ALT-TJKT-001', $item->item_code);
        $this->assertNotNull($item->image_path);
        Storage::disk($imageDisk)->assertExists($item->image_path);
        $this->assertSame(
            Storage::disk($imageDisk)->url($item->image_path),
            $item->image_url,
        );
    }

    public function test_item_image_must_be_an_image(): void
    {
        Storage::fake(config('filesystems.image_disk'));

        $response = $this->actingAs(User::factory()->admin()->create())
            ->from(route('items.create'))
            ->post(route('items.store'), [
                'item_name' => 'Multimeter',
                'item_type' => 'alat',
                'item_stock' => 1,
                'item_unit' => 'unit',
                'condition' => 'baik',
                'image' => UploadedFile::fake()->create('manual.pdf', 5, 'application/pdf'),
            ]);

        $response->assertRedirect(route('items.create'));
        $response->assertSessionHasErrors('image');
        $this->assertDatabaseMissing('items', ['item_name' => 'Multimeter']);
    }

    public function test_tool_catalog_includes_the_item_image_url(): void
    {
        $imageDisk = config('filesystems.image_disk');
        Storage::fake($imageDisk);
        $imagePath = UploadedFile::fake()->image('router.png')->store('items', $imageDisk);

        $item = Item::create([
            'item_name' => 'Router',
            'item_type' => 'alat',
            'item_stock' => 1,
            'item_unit' => 'unit',
            'image_path' => $imagePath,
        ]);

        $this->actingAs(User::factory()->create())
            ->get(route('tools.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->component('tools/index')
                ->where('items.data.0.id', $item->item_code)
                ->where('items.data.0.image_url', Storage::disk($imageDisk)->url($imagePath)),
            );
    }
}
