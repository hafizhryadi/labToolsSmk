<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Models\User;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * Validate and create a newly registered user.
     *
     * @param  array<string, string>  $input
     */
    public function create(array $input): User
    {
        Validator::make($input, [
            ...$this->profileRules(),
            'nomor_induk' => ['required', 'string', 'max:50', Rule::unique(User::class, 'nomor_induk')],
            'role' => ['nullable', 'string', Rule::in(['siswa', 'guru'])],
            'password' => $this->passwordRules(),
        ])->validate();

        return User::create([
            'name' => $input['name'],
            'nomor_induk' => trim($input['nomor_induk']),
            'email' => $input['email'],
            'role' => $input['role'] ?? 'siswa',
            'account_status' => 'pending',
            'verified_at' => null,
            'email_verified_at' => now(),
            'password' => $input['password'],
        ]);
    }
}
