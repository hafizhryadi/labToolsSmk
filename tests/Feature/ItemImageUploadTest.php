<?php

namespace Tests\Feature;

use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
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
                'item_code' => 'ALT-TKJ-010',
                'item_name' => 'Multimeter',
                'item_type' => 'alat',
                'item_stock' => 1,
                'item_unit' => 'unit',
                'condition' => 'baik',
                'image' => UploadedFile::fake()->image('multimeter.png'),
            ]);

        $response->assertRedirect(route('items.index'));

        $item = Item::query()->where('item_code', 'ALT-TKJ-010')->firstOrFail();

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
                'item_code' => 'ALT-TKJ-011',
                'item_name' => 'Multimeter',
                'item_type' => 'alat',
                'item_stock' => 1,
                'item_unit' => 'unit',
                'condition' => 'baik',
                'image' => UploadedFile::fake()->create('manual.pdf', 5, 'application/pdf'),
            ]);

        $response->assertRedirect(route('items.create'));
        $response->assertSessionHasErrors('image');
        $this->assertDatabaseMissing('items', ['item_code' => 'ALT-TKJ-011']);
    }
}
