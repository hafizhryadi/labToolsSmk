<?php

use App\Services\AprioriService;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('apriori:mine {--support=15} {--confidence=40}', function (AprioriService $apriori) {
    $supp = (float) $this->option('support');
    $conf = (float) $this->option('confidence');
    $this->info("Menjalankan Algoritma Apriori (Min Support: {$supp}%, Min Confidence: {$conf}%)...");

    $result = $apriori->generateRules($supp, $conf);

    $this->info("Selesai! Ditemukan {$result['rules_generated']} aturan asosiasi dari {$result['transactions_count']} transaksi.");
})->purpose('Jalankan mining algoritma Apriori dari riwayat peminjaman alat');
