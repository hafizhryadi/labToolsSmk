<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->string('transaction_code')->primary();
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

        Schema::create('code_sequences', function (Blueprint $table) {
            $table->string('sequence_name')->primary();
            $table->unsignedBigInteger('last_number')->default(0);
        });

        DB::table('code_sequences')->insert([
            ['sequence_name' => 'items', 'last_number' => 0],
            ['sequence_name' => 'transactions', 'last_number' => 0],
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('code_sequences');
        Schema::dropIfExists('transactions');
    }
};
