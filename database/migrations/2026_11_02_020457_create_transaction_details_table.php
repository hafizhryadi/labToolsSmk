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
        Schema::create('transaction_details', function (Blueprint $table) {
            $table->id();
            $table->string('transaction_id');
            $table->foreign('transaction_id')
                ->references('transaction_code')
                ->on('transactions')
                ->cascadeOnDelete();
            $table->string('item_id');
            $table->foreign('item_id')
                ->references('item_code')
                ->on('items')
                ->restrictOnDelete();
            $table->unsignedInteger('quantity')->default(1);
            $table->enum('condition_on_borrow', ['baik', 'rusak_ringan'])->default('baik');
            $table->enum('condition_on_return', ['baik', 'rusak_ringan', 'rusak_berat'])->nullable();
            $table->text('note')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaction_details');
    }
};
