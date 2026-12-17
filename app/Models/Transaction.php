<?php

namespace App\Models;

use App\Services\CodeSequenceService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Transaction extends Model
{
    use SoftDeletes;

    protected $primaryKey = 'transaction_code';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $appends = ['id'];

    protected $fillable = [
        'transaction_code',
        'user_id',
        'transaction_date',
        'return_date',
        'actual_return_date',
        'status',
        'purpose',
        'admin_notes',
    ];

    protected function casts(): array
    {
        return [
            'transaction_date' => 'date:Y-m-d',
            'return_date' => 'date:Y-m-d',
            'actual_return_date' => 'date:Y-m-d',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Transaction $transaction) {
            $transaction->transaction_code = app(CodeSequenceService::class)->next('transactions', 'TRC-TJKT');
        });
    }

    public function getIdAttribute(): string
    {
        return $this->getKey();
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function details(): HasMany
    {
        return $this->hasMany(TransactionDetail::class, 'transaction_id', 'transaction_code');
    }
}
