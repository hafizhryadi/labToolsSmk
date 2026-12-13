<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;
use Laravel\Fortify\Contracts\PasskeyUser;
use Laravel\Fortify\PasskeyAuthenticatable;
use Laravel\Fortify\TwoFactorAuthenticatable;

/**
 * @property int $id
 * @property string $name
 * @property string $nomor_induk
 * @property string $email
 * @property string $role
 * @property string $account_status
 * @property Carbon|null $borrowing_suspended_until
 * @property Carbon|null $verified_at
 * @property int|null $verified_by
 * @property string|null $rejection_reason
 * @property Carbon|null $email_verified_at
 * @property string $password
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property Carbon|null $two_factor_confirmed_at
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'name',
    'nomor_induk',
    'email',
    'password',
    'role',
    'account_status',
    'verified_at',
    'verified_by',
    'rejection_reason',
    'email_verified_at',
])]
#[Hidden(['password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token'])]
class User extends Authenticatable implements MustVerifyEmail, PasskeyUser
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, PasskeyAuthenticatable, TwoFactorAuthenticatable, SoftDeletes;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'verified_at' => 'datetime',
            'password' => 'hashed',
            'borrowing_suspended_until' => 'datetime',
            'two_factor_confirmed_at' => 'datetime',
        ];
    }

    public function isAccountVerified(): bool
    {
        return $this->account_status === 'verified';
    }

    public function isBorrowingSuspended(): bool
    {
        return in_array($this->role, ['siswa', 'guru'], true)
            && $this->borrowing_suspended_until?->isFuture() === true;
    }

    public function borrowingSuspensionMessage(): string
    {
        $availableAgainAt = $this->borrowing_suspended_until
            ?->copy()
            ->setTimezone('Asia/Jakarta')
            ->format('d-m-Y H:i');

        return 'Peminjaman dibekukan karena pengembalian terlambat. Akses kembali pada '
            .$availableAgainAt.'.';
    }

    public function verifier(): BelongsTo
    {
        return $this->belongsTo(self::class, 'verified_by');
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class);
    }
}
