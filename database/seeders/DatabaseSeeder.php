<?php

namespace Database\Seeders;

use App\Models\Item;
use App\Models\Transaction;
use App\Models\TransactionDetail;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Akun Pengguna
        $admin = User::firstOrCreate(
            ['email' => 'admin@email.com'],
            [
                'name' => 'Kepala Lab TJKT (Admin)',
                'nomor_induk' => 'ADM001',
                'role' => 'admin',
                'account_status' => 'verified',
                'verified_at' => now(),
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // $guru = User::firstOrCreate(
        //     ['email' => 'guru@email.com'],
        //     [
        //         'name' => 'Guru Pengampu TKJ',
        //         'nomor_induk' => 'GUR001',
        //         'role' => 'guru',
        //         'account_status' => 'verified',
        //         'verified_at' => now(),
        //         'verified_by' => $admin->id,
        //         'password' => Hash::make('password'),
        //         'email_verified_at' => now(),
        //     ]
        // );

        // $siswa = User::firstOrCreate(
        //     ['email' => 'siswa@email.com'],
        //     [
        //         'name' => 'Ahmad Siswa TKJ',
        //         'nomor_induk' => 'NIS202601',
        //         'role' => 'siswa',
        //         'account_status' => 'verified',
        //         'verified_at' => now(),
        //         'verified_by' => $admin->id,
        //         'password' => Hash::make('password'),
        //         'email_verified_at' => now(),
        //     ]
        // );

        // $siswa2 = User::firstOrCreate(
        //     ['email' => 'budi@email.com'],
        //     [
        //         'name' => 'Budi Siswa TKJ',
        //         'nomor_induk' => 'NIS202602',
        //         'role' => 'siswa',
        //         'account_status' => 'verified',
        //         'verified_at' => now(),
        //         'verified_by' => $admin->id,
        //         'password' => Hash::make('password'),
        //         'email_verified_at' => now(),
        //     ]
        // );

        // User::firstOrCreate(
        //     ['email' => 'siti@email.com'],
        //     [
        //         'name' => 'Siti Aisyah (Pendaftar Baru)',
        //         'nomor_induk' => 'NIS202603',
        //         'role' => 'siswa',
        //         'account_status' => 'pending',
        //         'verified_at' => null,
        //         'password' => Hash::make('password'),
        //         'email_verified_at' => now(),
        //     ]
        // );

        // 2. Data Peralatan dan Bahan Lab TKJ
        // $itemsData = [
        //     [
        //         'item_code' => 'ALT-TKJ-001',
        //         'item_name' => 'Crimping Tool RJ45/RJ11',
        //         'item_type' => 'alat',
        //         'item_stock' => 15,
        //         'item_unit' => 'unit',
        //         'description' => 'Tang crimping untuk memasang konektor RJ45 dan RJ11 pada kabel UTP.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subMonths(1),
        //     ],
        //     [
        //         'item_code' => 'ALT-TKJ-002',
        //         'item_name' => 'LAN Cable Tester Network',
        //         'item_type' => 'alat',
        //         'item_stock' => 12,
        //         'item_unit' => 'unit',
        //         'description' => 'Tester kabel jaringan LAN RJ45 dan RJ11 untuk menguji kontinuitas kabel.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subMonths(1),
        //     ],
        //     [
        //         'item_code' => 'BHN-TKJ-001',
        //         'item_name' => 'Konektor RJ45 Cat5e/Cat6',
        //         'item_type' => 'bahan',
        //         'item_stock' => 100,
        //         'item_unit' => 'pcs',
        //         'description' => 'Kepala konektor RJ45 modular untuk terminasi kabel UTP.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => null,
        //     ],
        //     [
        //         'item_code' => 'BHN-TKJ-002',
        //         'item_name' => 'Kabel UTP Belden Cat6',
        //         'item_type' => 'bahan',
        //         'item_stock' => 300,
        //         'item_unit' => 'meter',
        //         'description' => 'Kabel jaringan UTP Cat6 kecepatan gigabit untuk praktik pengkabelan.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => null,
        //     ],
        //     [
        //         'item_code' => 'ALT-TKJ-003',
        //         'item_name' => 'Router MikroTik RB951Ui-2HnD',
        //         'item_type' => 'alat',
        //         'item_stock' => 18,
        //         'item_unit' => 'unit',
        //         'description' => 'Routerboard wireless untuk konfigurasi routing, firewall, dan hotspot.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subMonths(2),
        //     ],
        //     [
        //         'item_code' => 'ALT-TKJ-004',
        //         'item_name' => 'Switch Manageable Cisco 2960 24-Port',
        //         'item_type' => 'alat',
        //         'item_stock' => 8,
        //         'item_unit' => 'unit',
        //         'description' => 'Switch manageable layer 2 untuk konfigurasi VLAN dan trunking.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subMonths(3),
        //     ],
        //     [
        //         'item_code' => 'ALT-TKJ-005',
        //         'item_name' => 'Fusion Splicer Fiber Optic',
        //         'item_type' => 'alat',
        //         'item_stock' => 3,
        //         'item_unit' => 'unit',
        //         'description' => 'Alat penyambung serat kaca kabel fiber optik presisi tinggi.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subWeeks(2),
        //     ],
        //     [
        //         'item_code' => 'ALT-TKJ-006',
        //         'item_name' => 'Optical Power Meter (OPM) & VFL Laser',
        //         'item_type' => 'alat',
        //         'item_stock' => 5,
        //         'item_unit' => 'unit',
        //         'description' => 'Alat ukur redaman daya optik dan senter visual laser pencari patahan fiber.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subMonths(1),
        //     ],
        //     [
        //         'item_code' => 'ALT-TKJ-007',
        //         'item_name' => 'Fiber Cleaver Presisi',
        //         'item_type' => 'alat',
        //         'item_stock' => 4,
        //         'item_unit' => 'unit',
        //         'description' => 'Pemotong inti core fiber optik sebelum proses splicing.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subMonths(1),
        //     ],
        //     [
        //         'item_code' => 'ALT-TKJ-008',
        //         'item_name' => 'Stripper Dropcore & Miller Tang Fiber',
        //         'item_type' => 'alat',
        //         'item_stock' => 6,
        //         'item_unit' => 'unit',
        //         'description' => 'Tang pengupas kulit kabel dropcore dan coating serat optik.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subMonths(2),
        //     ],
        //     [
        //         'item_code' => 'BHN-TKJ-003',
        //         'item_name' => 'Protection Sleeve Fiber 60mm',
        //         'item_type' => 'bahan',
        //         'item_stock' => 80,
        //         'item_unit' => 'pcs',
        //         'description' => 'Selongsong pelindung sambungan lebur fiber optik.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => null,
        //     ],
        //     [
        //         'item_code' => 'ALT-TKJ-009',
        //         'item_name' => 'Access Point Indoor UniFi AC LR',
        //         'item_type' => 'alat',
        //         'item_stock' => 7,
        //         'item_unit' => 'unit',
        //         'description' => 'Access point enterprise untuk praktik manajemen jaringan nirkabel.',
        //         'condition' => 'baik',
        //         'last_maintenance_date' => Carbon::now()->subMonths(2),
        //     ],
        // ];

        // $createdItems = [];
        // foreach ($itemsData as $data) {
        //     $createdItems[$data['item_code']] = Item::firstOrCreate(
        //         ['item_code' => $data['item_code']],
        //         $data
        //     );
        // }

        // // 3. Transaksi Historis (Untuk Pola Apriori: UTP Crimping, Fiber Splicing, Network Config)
        // $txPatterns = [
        //     // Sesi Praktikum Pengkabelan UTP (Crimping + Tester + RJ45 + Kabel UTP)
        //     [
        //         'user' => $siswa,
        //         'days_ago' => 14,
        //         'status' => 'dikembalikan',
        //         'purpose' => 'Praktik Pembuatan Kabel Straight dan Cross UTP',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-001', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-002', 'qty' => 1],
        //             ['code' => 'BHN-TKJ-001', 'qty' => 4],
        //             ['code' => 'BHN-TKJ-002', 'qty' => 5],
        //         ],
        //     ],
        //     [
        //         'user' => $siswa2,
        //         'days_ago' => 12,
        //         'status' => 'dikembalikan',
        //         'purpose' => 'Praktik Pengkabelan Jaringan LAN Dasar',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-001', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-002', 'qty' => 1],
        //             ['code' => 'BHN-TKJ-001', 'qty' => 6],
        //             ['code' => 'BHN-TKJ-002', 'qty' => 8],
        //         ],
        //     ],
        //     [
        //         'user' => $guru,
        //         'days_ago' => 10,
        //         'status' => 'dikembalikan',
        //         'purpose' => 'Demo Guru: Pengkabelan dan Uji Koneksi LAN',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-001', 'qty' => 2],
        //             ['code' => 'ALT-TKJ-002', 'qty' => 2],
        //             ['code' => 'BHN-TKJ-001', 'qty' => 10],
        //         ],
        //     ],
        //     // Sesi Praktikum Fiber Optic (Splicer + OPM + Cleaver + Stripper + Protection Sleeve)
        //     [
        //         'user' => $siswa,
        //         'days_ago' => 8,
        //         'status' => 'dikembalikan',
        //         'purpose' => 'Praktik Penyambungan Serat Optik Fiber To The Home',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-005', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-006', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-007', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-008', 'qty' => 1],
        //             ['code' => 'BHN-TKJ-003', 'qty' => 4],
        //         ],
        //     ],
        //     [
        //         'user' => $siswa2,
        //         'days_ago' => 6,
        //         'status' => 'dikembalikan',
        //         'purpose' => 'Uji Kompetensi Sambungan Fiber Optic',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-005', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-006', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-007', 'qty' => 1],
        //             ['code' => 'BHN-TKJ-003', 'qty' => 2],
        //         ],
        //     ],
        //     // Sesi Praktikum Routing & Switching (MikroTik + Cisco Switch + Kabel UTP)
        //     [
        //         'user' => $siswa,
        //         'days_ago' => 4,
        //         'status' => 'dikembalikan',
        //         'purpose' => 'Praktik Routing MikroTik dan VLAN Trunking Cisco',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-003', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-004', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-002', 'qty' => 1],
        //         ],
        //     ],
        //     [
        //         'user' => $siswa2,
        //         'days_ago' => 3,
        //         'status' => 'dikembalikan',
        //         'purpose' => 'Konfigurasi Hotspot MikroTik dan Access Point UniFi',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-003', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-009', 'qty' => 1],
        //         ],
        //     ],
        //     // Transaksi Berjalan (Aktif)
        //     [
        //         'user' => $siswa,
        //         'days_ago' => 1,
        //         'status' => 'dipinjam',
        //         'purpose' => 'Praktik Mandiri Crimping Kabel UTP',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-001', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-002', 'qty' => 1],
        //         ],
        //     ],
        //     // Transaksi Menunggu Verifikasi (Untuk demo approval Admin)
        //     [
        //         'user' => $siswa2,
        //         'days_ago' => 0,
        //         'status' => 'menunggu_verifikasi',
        //         'purpose' => 'Pengajuan Praktik Konfigurasi VLAN Laboratorium',
        //         'items' => [
        //             ['code' => 'ALT-TKJ-003', 'qty' => 1],
        //             ['code' => 'ALT-TKJ-004', 'qty' => 1],
        //         ],
        //     ],
        // ];

        // foreach ($txPatterns as $txData) {
        //     $txDate = Carbon::now()->subDays($txData['days_ago'])->toDateString();
        //     $retDate = Carbon::now()->subDays(max(0, $txData['days_ago'] - 1))->toDateString();
        //     $actualRetDate = $txData['status'] === 'dikembalikan' ? $retDate : null;

        //     $tx = Transaction::create([
        //         'user_id' => $txData['user']->id,
        //         'transaction_date' => $txDate,
        //         'return_date' => $retDate,
        //         'actual_return_date' => $actualRetDate,
        //         'status' => $txData['status'],
        //         'purpose' => $txData['purpose'],
        //         'admin_notes' => $txData['status'] === 'dikembalikan' ? 'Peralatan kembali lengkap dan berfungsi baik' : null,
        //     ]);

        //     foreach ($txData['items'] as $itemLine) {
        //         if (isset($createdItems[$itemLine['code']])) {
        //             TransactionDetail::create([
        //                 'transaction_id' => $tx->id,
        //                 'item_id' => $createdItems[$itemLine['code']]->id,
        //                 'quantity' => $itemLine['qty'],
        //                 'condition_on_borrow' => 'baik',
        //                 'condition_on_return' => $txData['status'] === 'dikembalikan' ? 'baik' : null,
        //             ]);
        //         }
        //     }
        // }
    }
}
