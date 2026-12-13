# LabTools SMK MCP Server

Server MCP lokal (Model Context Protocol over `stdio`) khusus proyek **LabTools SMK** agar agent dapat menginspeksi struktur proyek, rute Laravel, skema database SQLite + migrasi, indeks simbol, serta membaca banyak file sekaligus dalam satu pemanggilan.

## Daftar Tools

1. **`project_overview`** — Mengambil peta direktori proyek, versi stack (`Laravel`, `React`, `Inertia`, `Fortify`, `Tailwind`), dan ringkasan seluruh file sumber.
2. **`read_files_batch`** — Membaca banyak file sekaligus (hingga 20 file dalam 1 panggilan) lengkap dengan nomor baris.
3. **`search_codebase`** — Pencarian teks/regex cepat di `app/`, `routes/`, `database/`, `resources/js/`, atau `tests/` (otomatis melewati `vendor`, `node_modules`, `storage`, `public/build`).
4. **`inspect_laravel_routes`** — Mengambil definisi rute dari `routes/*.php` sekaligus output `php artisan route:list --json`.
5. **`inspect_database_schema`** — Membaca semua file migrasi sekaligus kolom & jumlah baris langsung dari `database/database.sqlite`.
6. **`inspect_symbols_map`** — Mengindeks model, controller, service, halaman React, dan komponen beserta method dan rute yang dirujuk.
7. **`inspect_feature_slice`** — Membaca seluruh file terkait satu fitur sekaligus (`auth`, `users`, `tools`, `loans`, `items`, `transactions`, `apriori`, `dashboard`, `layout`).

## Resources

- `labtools://overview`
- `labtools://schema`
- `labtools://routes`
- `labtools://symbols`

## Menjalankan Manual

```bash
node mcp/labtools-mcp.mjs
```
