<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage;
use App\Services\CodeSequenceService;

class Item extends Model
{
    use SoftDeletes;

    protected $primaryKey = 'item_code';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'item_code',
        'item_name',
        'item_type',
        'item_stock',
        'item_unit',
        'description',
        'condition',
        'last_maintenance_date',
        'image_path',
    ];

    protected $appends = ['id', 'image_url'];

    protected $casts = [
        'item_stock' => 'integer',
        'last_maintenance_date' => 'date',
    ];

    protected static function booted(): void
    {
        static::creating(function (Item $item) {
            $item->item_code = app(CodeSequenceService::class)->next('items', 'ALT-TJKT');
        });
    }

    public function getIdAttribute(): string
    {
        return $this->getKey();
    }

    public function transactionDetails(): HasMany
    {
        return $this->hasMany(TransactionDetail::class, 'item_id', 'item_code');
    }

    public function getImageUrlAttribute(): ?string
    {
        return $this->image_path
            ? Storage::disk(config('filesystems.image_disk'))->url($this->image_path)
            : null;
    }
}
