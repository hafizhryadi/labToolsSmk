<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Storage;

class Item extends Model
{
    use SoftDeletes;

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

    protected $appends = ['image_url'];

    protected $casts = [
        'item_stock' => 'integer',
        'last_maintenance_date' => 'date',
    ];

    public function transactionDetails(): HasMany
    {
        return $this->hasMany(TransactionDetail::class);
    }

    public function getImageUrlAttribute(): ?string
    {
        return $this->image_path
            ? Storage::disk(config('filesystems.image_disk'))->url($this->image_path)
            : null;
    }
}
