<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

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
    ];

    protected $casts = [
        'item_stock' => 'integer',
        'last_maintenance_date' => 'date',
    ];

    public function transactionDetails(): HasMany
    {
        return $this->hasMany(TransactionDetail::class);
    }
}
