<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->enum('account_status', ['pending', 'verified', 'rejected'])
                ->default('verified')
                ->after('role');
            $table->timestamp('verified_at')
                ->nullable()
                ->after('account_status');
            $table->foreignId('verified_by')
                ->nullable()
                ->after('verified_at')
                ->constrained('users')
                ->nullOnDelete();
            $table->string('rejection_reason', 500)
                ->nullable()
                ->after('verified_by');
        });

        DB::table('users')
            ->whereNull('verified_at')
            ->update([
                'account_status' => 'verified',
                'verified_at' => now(),
            ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropConstrainedForeignId('verified_by');
            $table->dropColumn(['account_status', 'verified_at', 'rejection_reason']);
        });
    }
};
