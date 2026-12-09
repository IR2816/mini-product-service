# Mini Product Service V2

Bun + TypeScript + MySQL, dijalankan dengan Docker Compose.

## Cara menjalankan

1. Salin `.env.example` menjadi `.env`, lalu isi password.
2. Validasi konfigurasi: `docker compose config`
3. Build dan jalankan: `docker compose up -d --build`
4. Cek status: `docker compose ps`
5. Buka `http://localhost:3000/products`
6. Lihat log: `docker compose logs -f app`

Mode watch: `docker compose up --watch`

## Pemeriksaan otomatis (GitHub Actions)

Workflow `Pemeriksaan Project` berjalan setiap ada `push` atau `pull request`.
Di runner Ubuntu, workflow mengambil kode, menyiapkan Bun 1.4.4, memasang
dependency sesuai `bun.lock`, menjalankan `bun run test`, lalu memeriksa tipe
dengan `bun run typecheck`. Jika salah satu langkah gagal, buka tab **Actions**
di GitHub, pilih workflow run, lalu periksa log pada langkah yang gagal.

Test route berjalan tanpa koneksi MySQL dengan mengganti loader produk
menggunakan fungsi tiruan. Project belum memiliki konfigurasi lint, jadi lint
belum menjadi bagian dari workflow.

## Uji persistensi data

1. Ubah atau tambah data produk di database.
2. `docker compose down`
3. `docker compose up -d`
4. Cek `/products`, data harus tetap ada.

Peringatan: `docker compose down -v` ikut menghapus volume.

## Bukti uji

(Tempel screenshot di sini, jangan tampilkan password.)

## Laporan debugging

| Kasus | Gejala | Bukti | Penyebab | Tindakan | Hasil |
|---|---|---|---|---|---|
| 1. Database belum siap | | | | | |
| 2. Salah DB_HOST | | | | | |
| 3. Data hilang | | | | | |