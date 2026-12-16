<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('items', function (Blueprint $table) {
            $table->id();
            $table->string('item_code')->unique();
            $table->string('item_name');
            $table->string('image_path')->nullable();
            $table->enum('item_type', ['alat', 'bahan'])->default('alat');
            $table->unsignedInteger('item_stock');
            $table->string('item_unit');
            $table->text('description')->nullable();
            $table->enum('condition', ['baik', 'rusak_ringan', 'butuh_perawatan'])->default('baik');
            $table->date('last_maintenance_date')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};
