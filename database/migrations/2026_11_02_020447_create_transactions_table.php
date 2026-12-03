<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->string('transaction_code')->unique()->nullable();
            $table->foreignId('user_id')
                ->constrained('users')
                ->restrictOnDelete();
            $table->date('transaction_date');
            $table->date('return_date')->nullable();
            $table->date('actual_return_date')->nullable();
            $table->enum('status', [
                'menunggu_verifikasi',
                'dipinjam',
                'dikembalikan',
                'ditolak',
                'terlambat',
            ])->default('menunggu_verifikasi');
            $table->text('purpose')->nullable();
            $table->text('admin_notes')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
