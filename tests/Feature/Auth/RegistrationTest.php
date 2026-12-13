<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Fortify\Features;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->skipUnlessFortifyHas(Features::registration());
    }

    public function test_registration_screen_can_be_rendered()
    {
        $response = $this->get(route('register'));

        $response->assertOk();
    }

    public function test_new_users_can_register_and_require_admin_verification()
    {
        $response = $this->post(route('register.store'), [
            'name' => 'Test User',
            'nomor_induk' => 'NIS999001',
            'role' => 'siswa',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $this->assertGuest();
        $response->assertRedirect(route('login', absolute: false));

        $user = User::where('email', 'test@example.com')->firstOrFail();
        $this->assertSame('pending', $user->account_status);
        $this->assertNull($user->verified_at);

        // Cannot log in while pending admin verification
        $loginResponse = $this->post(route('login.store'), [
            'email' => 'test@example.com',
            'password' => 'password',
        ]);

        $this->assertGuest();
        $loginResponse->assertSessionHasErrors('email');
    }
}
