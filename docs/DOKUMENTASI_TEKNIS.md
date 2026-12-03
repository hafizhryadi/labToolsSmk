# DOKUMENTASI TEKNIS SISTEM (TECHNICAL SPECIFICATION DOCUMENT)

**Sistem Manajemen Prediktif Ketersediaan dan Perawatan Inventaris Laboratorium Komputer dan Jaringan Menggunakan Algoritma Apriori**

- Dokumen: Spesifikasi Teknis & Arsitektur Perangkat Lunak (_Software Architecture & Technical Specification_)
- Versi Rilis: 1.0.0
- Target Pembaca: _Software Engineer, Database Administrator, System Analyst, Code Reviewer_
- Lingkungan Target: PHP 8.2+, Laravel 12.x, Node.js 20+, React 19, TypeScript 5.7+

---

## 1. Arsitektur Perangkat Lunak & Pola Desain (Software Architecture)

Aplikasi mengadopsi pola **Monolithic Modern dengan Arsitektur Komponen Terpisah (Decoupled UI via Inertia.js protocol)**. Sistem tidak menggunakan REST API decoupling tradisional yang terpisah server, melainkan memanfaatkan Inertia.js sebagai adapter komunikasi state antara Laravel dan React tanpa memerlukan pembuatan API client terpisah.

```mermaid
graph TB
    subgraph ClientLayer["Frontend Client Layer (Browser)"]
        ReactApp["React 19 Application (SPA Engine)"]
        CartContext["CartContext (State & LocalStorage Sync)"]
        UIComponents["shadcn/ui + Radix UI Primitives"]
        Tailwind["Tailwind CSS v4 Styling Engine"]
        ReactApp --> CartContext
        ReactApp --> UIComponents
        UIComponents --> Tailwind
    end

    subgraph InertiaProtocol["Inertia.js Protocol Bridge"]
        InertiaMiddleware["HandleInertiaRequests Middleware"]
        InertiaResponse["Inertia::render() Props Serializer"]
    end

    subgraph BackendLayer["Backend Application Layer (Laravel 12 / PHP 8.2+)"]
        Routing["Web Routing Engine (routes/web.php)"]
        AuthMiddleware["Auth & RBAC Middleware (EnsureUserIsAdmin)"]

        subgraph Controllers["HTTP Controllers"]
            ToolCtrl["ToolController"]
            LoanCtrl["LoanController"]
            TxCtrl["TransactionController"]
            AprioriCtrl["AprioriRuleController"]
            DashCtrl["DashboardController"]
        end

        subgraph DomainServices["Domain & Mining Services"]
            AprioriService["AprioriService (Mining & Association Engine)"]
        end

        subgraph DataAccess["Eloquent ORM & Query Builder"]
            ItemModel["Item Model"]
            TxModel["Transaction Model"]
            TxDetailModel["TransactionDetail Model"]
            RuleModel["AprioriRule Model"]
            UserModel["User Model"]
        end
    end

    subgraph StorageLayer["Database & File System Layer"]
        Database[("SQLite / Relational Database")]
    end

    ClientLayer <-->|XHR / JSON Payload| InertiaProtocol
    InertiaProtocol <--> BackendLayer
    Routing --> AuthMiddleware --> Controllers
    Controllers --> DomainServices
    Controllers --> DataAccess
    DomainServices --> DataAccess
    DataAccess --> Database
```

### 1.1 Prinsip Desain Kunci

1. **Zero-Latency State Hydration**: Controller Laravel merender komponen React melalui `Inertia::render(view, props)` dengan properti ter-serialize langsung ke DOM root element (`data-page`).
2. **Isolated Dual-Portal Architecture**: Pemisahan antarmuka secara struktural melalui middleware kernel dan branching sidebar:
    - **Portal User**: Terbatas pada katalog alat, drawer keranjang peminjaman, rekomendasi _association items_, dan endpoint `my-loans`.
    - **Portal Admin**: Terproteksi oleh `EnsureUserIsAdmin` middleware (HTTP 403 jika `role !== 'admin'`), memiliki akses ke mutasi master inventaris, persetujuan transaksi, eksekusi komputasi Apriori, dan monitoring keausan alat.
3. **Pemberian Skor Asosiasi Dinamis**: Algoritma Apriori menghasilkan aturan berarah ($A \Rightarrow B$), di mana rekomendasi saat _checkout_ dihitung secara _real-time_ dengan memetakan subset item keranjang siswa terhadap _antecedent_ yang tersimpan di basis data.

---

## 2. Struktur Basis Data Mendalam & Data Dictionary

### 2.1 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    users ||--o{ transactions : "places"
    transactions ||--|{ transaction_details : "contains"
    items ||--o{ transaction_details : "referenced_in"

    users {
        bigint id PK
        string name
        string nomor_induk UK "Nomor Induk Siswa/Pegawai"
        string email UK
        timestamp email_verified_at
        string password
        enum role "siswa, admin, guru"
        string remember_token
        timestamps timestamps
        softDeletes deleted_at
    }

    items {
        bigint id PK
        string item_code UK "Index kode inventaris"
        string item_name
        enum item_type "alat, bahan"
        unsigned_int item_stock "Kuantitas fisik"
        string item_unit "unit, pcs, meter, roll"
        text description
        enum condition "baik, rusak_ringan, butuh_perawatan"
        date last_maintenance_date
        timestamps timestamps
        softDeletes deleted_at
    }

    transactions {
        bigint id PK
        string transaction_code UK "Format: TRX-YYYYMMDD-XXXXX"
        bigint user_id FK "users.id (RESTRICT)"
        date transaction_date
        date return_date
        date actual_return_date
        enum status "menunggu_verifikasi, dipinjam, dikembalikan, ditolak, terlambat"
        text purpose
        text admin_notes
        timestamps timestamps
        softDeletes deleted_at
    }

    transaction_details {
        bigint id PK
        bigint transaction_id FK "transactions.id (CASCADE)"
        bigint item_id FK "items.id (RESTRICT)"
        unsigned_int quantity
        enum condition_on_borrow "baik, rusak_ringan"
        enum condition_on_return "baik, rusak_ringan, rusak_berat"
        text note
        timestamps timestamps
    }

    apriori_rules {
        bigint id PK
        json antecedent "Array item_id prasyarat"
        json consequent "Array item_id asosiasi"
        decimal support "5, 2 (Persentase)"
        decimal confidence "5, 2 (Persentase)"
        decimal lift "8, 4 (Rasio korelasi)"
        timestamps timestamps
    }
```

### 2.2 Spesifikasi Kolom dan Constraints

#### A. Tabel `items`

| Field                       | Tipe Data                                         | Nullable | Default        | Keterangan & Constraints                                                  |
| --------------------------- | ------------------------------------------------- | -------- | -------------- | ------------------------------------------------------------------------- |
| `id`                        | `BIGINT UNSIGNED`                                 | NO       | AUTO_INCREMENT | Primary Key                                                               |
| `item_code`                 | `VARCHAR(255)`                                    | NO       | -              | **UNIQUE**, format kode standar inventaris (`ALT-TKJ-XXX`, `BHN-TKJ-XXX`) |
| `item_name`                 | `VARCHAR(255)`                                    | NO       | -              | Nama barang                                                               |
| `item_type`                 | `ENUM('alat', 'bahan')`                           | NO       | `'alat'`       | Klasifikasi perlakuan inventaris                                          |
| `item_stock`                | `INT UNSIGNED`                                    | NO       | `0`            | Total stok fisik di laboratorium                                          |
| `item_unit`                 | `VARCHAR(50)`                                     | NO       | `'unit'`       | Satuan barang (`unit`, `pcs`, `meter`, `roll`)                            |
| `description`               | `TEXT`                                            | YES      | `NULL`         | Spesifikasi dan deskripsi teknis alat                                     |
| `condition`                 | `ENUM('baik', 'rusak_ringan', 'butuh_perawatan')` | NO       | `'baik'`       | Kondisi fisik alat untuk jadwal pemeliharaan                              |
| `last_maintenance_date`     | `DATE`                                            | YES      | `NULL`         | Tanggal terakhir servis/kalibrasi                                         |
| `created_at` / `updated_at` | `TIMESTAMP`                                       | YES      | `NULL`         | Audit trail Laravel                                                       |
| `deleted_at`                | `TIMESTAMP`                                       | YES      | `NULL`         | Soft delete marker                                                        |

#### B. Tabel `transactions`

| Field                | Tipe Data         | Nullable | Default                 | Keterangan & Constraints                                                         |
| -------------------- | ----------------- | -------- | ----------------------- | -------------------------------------------------------------------------------- |
| `id`                 | `BIGINT UNSIGNED` | NO       | AUTO_INCREMENT          | Primary Key                                                                      |
| `transaction_code`   | `VARCHAR(50)`     | YES      | `NULL`                  | **UNIQUE**, dihasilkan oleh Eloquent `creating` hook                             |
| `user_id`            | `BIGINT UNSIGNED` | NO       | -                       | Foreign Key -> `users(id)`, `ON DELETE RESTRICT`                                 |
| `transaction_date`   | `DATE`            | NO       | -                       | Tanggal pengajuan peminjaman                                                     |
| `return_date`        | `DATE`            | YES      | `NULL`                  | Estimasi tanggal pengembalian                                                    |
| `actual_return_date` | `DATE`            | YES      | `NULL`                  | Tanggal fisik barang kembali ke laboratorium                                     |
| `status`             | `ENUM`            | NO       | `'menunggu_verifikasi'` | Nilai: `menunggu_verifikasi`, `dipinjam`, `dikembalikan`, `ditolak`, `terlambat` |
| `purpose`            | `TEXT`            | YES      | `NULL`                  | Tujuan pemakaian / mata pelajaran                                                |
| `admin_notes`        | `TEXT`            | YES      | `NULL`                  | Catatan verifikasi / catatan kondisi alat saat kembali                           |
| `deleted_at`         | `TIMESTAMP`       | YES      | `NULL`                  | Soft delete marker                                                               |

#### C. Tabel `transaction_details`

| Field                 | Tipe Data                                     | Nullable | Default        | Keterangan & Constraints                               |
| --------------------- | --------------------------------------------- | -------- | -------------- | ------------------------------------------------------ |
| `id`                  | `BIGINT UNSIGNED`                             | NO       | AUTO_INCREMENT | Primary Key                                            |
| `transaction_id`      | `BIGINT UNSIGNED`                             | NO       | -              | Foreign Key -> `transactions(id)`, `ON DELETE CASCADE` |
| `item_id`             | `BIGINT UNSIGNED`                             | NO       | -              | Foreign Key -> `items(id)`, `ON DELETE RESTRICT`       |
| `quantity`            | `INT UNSIGNED`                                | NO       | `1`            | Jumlah kuantitas barang yang dipinjam                  |
| `condition_on_borrow` | `ENUM('baik', 'rusak_ringan')`                | NO       | `'baik'`       | Kondisi alat saat diserahkan ke siswa                  |
| `condition_on_return` | `ENUM('baik', 'rusak_ringan', 'rusak_berat')` | YES      | `NULL`         | Kondisi fisik saat dikembalikan oleh siswa             |
| `note`                | `TEXT`                                        | YES      | `NULL`         | Catatan spesifik per item                              |

#### D. Tabel `apriori_rules`

| Field        | Tipe Data         | Nullable | Default        | Keterangan & Constraints                         |
| ------------ | ----------------- | -------- | -------------- | ------------------------------------------------ |
| `id`         | `BIGINT UNSIGNED` | NO       | AUTO_INCREMENT | Primary Key                                      |
| `antecedent` | `JSON`            | NO       | -              | Array bilangan bulat berisi ID item pemicu ($X$) |
| `consequent` | `JSON`            | NO       | -              | Array bilangan bulat berisi ID item target ($Y$) |
| `support`    | `DECIMAL(5, 2)`   | NO       | -              | Nilai persentase dukungan ($0.00 - 100.00$)      |
| `confidence` | `DECIMAL(5, 2)`   | NO       | -              | Nilai persentase kepastian ($0.00 - 100.00$)     |
| `lift`       | `DECIMAL(8, 4)`   | YES      | `NULL`         | Rasio korelasi asosiasi ($> 1.0$ valid)          |

---

## 3. Logika Domain & State Machine Transaksi

```mermaid
stateDiagram-v2
    [*] --> menunggu_verifikasi : Siswa submit keranjang pinjam (POST /loans)

    menunggu_verifikasi --> dipinjam : Admin setujui pengajuan (POST /transactions/{id}/approve)
    menunggu_verifikasi --> ditolak : Admin tolak pengajuan (POST /transactions/{id}/reject)

    dipinjam --> dikembalikan : Siswa kembalikan alat (POST /transactions/{id}/return)
    dipinjam --> terlambat : Melewati return_date tanpa pengembalian
    terlambat --> dikembalikan : Siswa menyelesaikan pengembalian terlambat

    dikembalikan --> [*]
    ditolak --> [*]
```

### 3.1 Mutasi Ketersediaan Stok (_Subquery Atomicity_)

Untuk mencegah _race condition_ atau inkonsistensi stok fisik vs peminjaman, perhitungan stok tersedia dilakukan melalui subquery teragregasi langsung di database pada `ToolController.php`:

```sql
(items.item_stock - (
    SELECT COALESCE(SUM(transaction_details.quantity), 0)
    FROM transaction_details
    INNER JOIN transactions ON transactions.id = transaction_details.transaction_id
    WHERE transaction_details.item_id = items.id
      AND transactions.status IN ('dipinjam', 'terlambat')
      AND transactions.deleted_at IS NULL
)) AS available_stock
```

### 3.2 Transaksional Checkout Siswa (`LoanController.php`)

1. Pengajuan dieksekusi di dalam penutup `DB::transaction(Closure)`.
2. Sistem mengiterasi setiap item di payload:
    - Mengambil data master `Item::findOrFail($itemId)`.
    - Menghitung `available_stock` terkini.
    - Jika `requested_qty > available_stock`, transaksi dibatalkan (`rollback`) dan pesan kesalahan dikembalikan.
3. Transaksi dibuat dengan status default `'menunggu_verifikasi'`.
4. Rincian item ditulis ke `transaction_details`.

---

## 4. Spesifikasi Teknis Algoritma Apriori (`AprioriService.php`)

### 4.1 Definisi Formulasi Matematis

1. **Support Count**:
   $$\sigma(X) = |\{t \in T \mid X \subseteq t\}|$$
   Di mana $T$ adalah himpunan seluruh transaksi yang valid (`status IN ('dipinjam', 'dikembalikan', 'terlambat')`), dan $t$ adalah himpunan item dalam suatu transaksi.

2. **Support Percentage**:
   $$\text{Support}(X) = \frac{\sigma(X)}{|T|} \times 100\%$$

3. **Confidence**:
   Untuk kaidah $A \Rightarrow B$ di mana $A \cap B = \emptyset$:
   $$\text{Confidence}(A \Rightarrow B) = \frac{\text{Support}(A \cup B)}{\text{Support}(A)} \times 100\%$$

4. **Lift Ratio**:
   $$\text{Lift}(A \Rightarrow B) = \frac{\text{Confidence}(A \Rightarrow B) / 100}{\text{Support}(B) / 100} = \frac{\text{Support}(A \cup B)}{\text{Support}(A) \times \text{Support}(B)}$$

### 4.2 Pseudocode Engine Apriori

```text
ALGORITHM MineAprioriRules(Dataset T, minSupportPct, minConfidencePct)
    N = |T|
    minSupportCount = (minSupportPct / 100.0) * N

    // Langkah 1: Frequent 1-Itemset (L1)
    C1 = HitungFrekuensiTiapItem(T)
    L1 = { item | count(item) >= minSupportCount }
    SimpanSupport(L1)

    k = 2
    Lk_minus_1 = L1
    FrequentItemsets = L1

    // Langkah 2: Iterasi Candidate Generation (Apriori-Gen)
    WHILE Lk_minus_1 IS NOT EMPTY AND k <= 4 DO
        Ck = GenerateCandidates(Lk_minus_1, k)
        Lk = []
        FOR EACH candidate c IN Ck DO
            count = HitungKemunculanSubset(c, T)
            IF count >= minSupportCount THEN
                Lk.append(c)
                SimpanSupport(c, count / N)
                FrequentItemsets.append(c)
            END IF
        END FOR
        Lk_minus_1 = Lk
        k = k + 1
    END WHILE

    // Langkah 3: Rule Generation
    Rules = []
    FOR EACH itemset I IN FrequentItemsets WHERE |I| >= 2 DO
        Subsets = GenerateAllNonEmptyProperSubsets(I)
        FOR EACH antecedent A IN Subsets DO
            consequent B = I \ A
            confidence = Support(I) / Support(A) * 100%
            IF confidence >= minConfidencePct THEN
                lift = (confidence / 100.0) / Support(B)
                Rules.append({
                    antecedent: A,
                    consequent: B,
                    support: Support(I) * 100%,
                    confidence: confidence,
                    lift: lift
                })
            END IF
        END FOR
    END FOR

    TruncateDanSimpanKeDatabase(Rules)
    RETURN Rules
END ALGORITHM
```

### 4.3 Logika Rekomendasi Dinamis (`getRecommendations(itemIds, limit)`)

- Menerima array item ID yang sedang berada di keranjang atau sedang dibuka siswa di halaman detail.
- Melakukan pencocokan aturan asosiasi: Aturan dievaluasi jika $A \subseteq \text{ItemIds}$.
- Untuk setiap item target $b \in B$:
    - Jika $b \notin \text{ItemIds}$, hitung skor asosiasi: $\text{Skor} = \text{Lift} \times \text{Confidence}$.
- Mengurutkan item rekomendasi secara menurun berdasarkan skor tertinggi dan membatasi kuantitas hasil rekomendasi (`limit`).

### 4.4 Analisis Prediktif Pemeliharaan (`getPredictiveMaintenanceInsights()`)

- Menghitung frekuensi kumulatif pemakaian tiap peralatan melalui relasi `withCount(['transactionDetails'])`.
- Mengidentifikasi _korelasional keausan_: Jika item $A$ sering dipinjam bersama item $B$ dengan tingkat _confidence_ tinggi ($\ge 80\%$), sistem merekomendasikan inspeksi dan kalibrasi bundle serentak untuk menghemat waktu _downtime_ laboratorium.

---

## 5. Komponen Frontend & State Management

### 5.1 Arsitektur State Keranjang Peminjaman (`cart-context.tsx`)

State keranjang peminjaman diimplementasikan melalui React Context API murni dengan persistent storage layer:

- **Storage Key**: `'lab_borrow_cart_v1'` pada `window.localStorage`.
- **Atomic Action Handlers**:
    - `addItem(tool, quantity)`: Melakukan pengecekan apakah item sudah ada di keranjang. Jika sudah ada, kuantitas diakumulasi dengan pembatas $\min(\text{available\_stock}, \text{current} + \text{qty})$.
    - `updateQuantity(toolId, quantity)`: Mengatur kuantitas dengan batas atas `tool.available_stock`.
    - `removeItem(toolId)`: Menghapus item dari keranjang.
    - `clearCart()`: Mengosongkan keranjang setelah checkout berhasil.

### 5.2 Komponen Drawer Keranjang (`borrow-cart-sheet.tsx`)

- Memanfaatkan Radix UI Dialog primitive via `SheetContent`.
- **Padding Kontrak**:
    - Header: `px-6 py-5 border-b`
    - Body & Form: `px-6 py-5 space-y-5 overflow-y-auto` (menghindari teks menempel ke tepi kiri).
    - Footer Checkout: `px-6 py-4 border-t bg-muted/20`.
- **Asynchronous Apriori Trigger**:
  Menggunakan hook `useEffect` yang memantau perubahan array ID item di keranjang. Setiap perubahan memicu request `POST /api/tools/recommendations` dengan payload `{ item_ids: [...] }` untuk menampilkan kartu rekomendasi alat pendukung secara real-time.

---

## 6. Spesifikasi Kontrak API & Endpoints

### 6.1 `POST /api/tools/recommendations`

Mendapatkan rekomendasi alat pendukung berdasarkan kumpulan ID alat yang dipilih.

- **Headers**:
    ```http
    Content-Type: application/json
    X-CSRF-TOKEN: <token>
    X-Requested-With: XMLHttpRequest
    ```
- **Request Payload**:
    ```json
    {
        "item_ids": [1, 2]
    }
    ```
- **Response Body (200 OK)**:
    ```json
    [
        {
            "id": 3,
            "item_code": "BHN-TKJ-001",
            "item_name": "Konektor RJ45 Cat5e/Cat6",
            "item_type": "bahan",
            "item_stock": 100,
            "borrowed_stock": 0,
            "available_stock": 100,
            "item_unit": "pcs",
            "description": "Kepala konektor RJ45 modular untuk terminasi kabel UTP.",
            "condition": "baik",
            "availability": "Tersedia"
        }
    ]
    ```

---

### 6.2 `POST /loans`

Mengirimkan pengajuan peminjaman baru oleh user.

- **Akses**: Authenticated (`auth`, `verified`)
- **Request Payload**:
    ```json
    {
        "transaction_date": "2026-11-09",
        "return_date": "2026-11-11",
        "purpose": "Praktikum Jaringan Dasar - Pengkabelan UTP",
        "items": [
            { "item_id": 1, "quantity": 1 },
            { "item_id": 2, "quantity": 1 }
        ]
    }
    ```
- **Validation Rules**:
    - `transaction_date`: `required|date`
    - `return_date`: `required|date|after_or_equal:transaction_date`
    - `purpose`: `required|string|max:500`
    - `items`: `required|array|min:1`
    - `items.*.item_id`: `required|integer|exists:items,id`
    - `items.*.quantity`: `required|integer|min:1`
- **Response**: `302 Redirect` ke `my-loans` dengan session flash `success` atau `error`.

---

### 6.3 `POST /transactions/{transaction}/approve`

Menyetujui pengajuan peminjaman alat (Status: `menunggu_verifikasi` ➔ `dipinjam`).

- **Akses**: Admin Only (`auth`, `verified`, `admin`)
- **Pre-condition**: `transactions.status == 'menunggu_verifikasi'`
- **Request Payload**:
    ```json
    {
        "admin_notes": "Disetujui untuk sesi praktikum Lab 2."
    }
    ```
- **State Change**:
    - `status` = `'dipinjam'`
    - Stok tersedia item berkurang secara resmi.

---

### 6.4 `POST /transactions/{transaction}/return`

Mengonfirmasi pengembalian alat fisik ke inventaris laboratorium.

- **Akses**: Admin Only (`auth`, `verified`, `admin`)
- **Pre-condition**: `transactions.status IN ('dipinjam', 'terlambat')`
- **Request Payload**:
    ```json
    {
        "admin_notes": "Peralatan kembali lengkap dan berfungsi normal.",
        "details": [
            {
                "id": 10,
                "condition_on_return": "baik",
                "note": "Kondisi fisik utuh"
            }
        ]
    }
    ```
- **State Change**:
    - `status` = `'dikembalikan'`
    - `actual_return_date` = `CURRENT_DATE()`
    - Stok tersedia item otomatis pulih.

---

### 6.5 `POST /apriori-rules/calculate`

Memicu kalkulasi ulang algoritma data mining Apriori.

- **Akses**: Admin Only (`auth`, `verified`, `admin`)
- **Request Payload**:
    ```json
    {
        "min_support": 15.0,
        "min_confidence": 40.0
    }
    ```
- **Validation Rules**:
    - `min_support`: `nullable|numeric|min:1|max:100`
    - `min_confidence`: `nullable|numeric|min:1|max:100`
- **Response**: `302 Redirect` ke `/apriori-rules` dengan rekap jumlah aturan yang berhasil digenerate.

---

## 7. Pipeline Keamanan & Kebijakan Akses (Security Architecture)

1. **Role-Based Access Control (RBAC)**:
    - Kolom `role` pada tabel `users` memiliki nilai `'siswa'`, `'guru'`, dan `'admin'`.
    - Akses rute administratif (`/items/*`, `/transactions/*`, `/apriori-rules/*`) diproteksi oleh middleware `EnsureUserIsAdmin.php`.
    - Rute `/dashboard` memeriksa hak akses:
        ```php
        if (request()->user()->role !== 'admin') {
            return to_route('tools.index');
        }
        ```
2. **Perlindungan Injeksi & Integritas Data**:
    - Seluruh query Eloquent menggunakan _parameter binding_ PDO (mencegah SQL Injection).
    - Validasi integritas Foreign Key (`RESTRICT` pada user dan item penghapusan) mencegah _orphan records_.
    - Token proteksi CSRF diinjeksi pada setiap mutasi Inertia/XHR (`X-CSRF-TOKEN`).
3. **Database Integrity & Soft Deletes**:
    - Tabel `users`, `items`, dan `transactions` mengimplementasikan trait `SoftDeletes`. Data yang dihapus tidak hilang secara fisik untuk keperluan audit trail.

---

## 8. Panduan Verifikasi & Testing Teknis

### 8.1 CLI Artisan Mining Command

Untuk memvalidasi algoritma Apriori secara langsung dari baris perintah:

```bash
php artisan apriori:mine --support=15 --confidence=40
```

Output yang diharapkan:

```text
Menjalankan Algoritma Apriori (Min Support: 15%, Min Confidence: 40%)..
Selesai! Ditemukan [N] aturan asosiasi dari [M] transaksi.
```

### 8.2 Frontend Type Checking & Bundle Verification

```bash
# Validasi TypeScript Types tanpa emit
npm run types:check

# Validasi Linter & Code Formatter
npm run check

# Kompilasi Produksi (Vite + Rolldown/Babel)
npm run build
```

Pastikan seluruh proses menghasilkan exit code `0`.
