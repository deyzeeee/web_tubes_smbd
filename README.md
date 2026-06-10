# Website Direktori Kuliner dan Perancangan Basis Data UMKM Street Food

Project ini merupakan website direktori kuliner untuk kebutuhan tugas besar **Sistem Manajemen Basis Data**. Aplikasi menampilkan data **UMKM** dan **MENU** dari NocoDB, lengkap dengan pencarian menu, filter kategori rasa, section menu best seller, statistik ringkas berbasis data menu, serta panel admin untuk kebutuhan CRUD.

## Fitur Utama

- Menampilkan daftar **menu** beserta **UMKM pemiliknya**.
- Pencarian terpadu berdasarkan:
  - nama menu,
  - 
  - kategori rasa,
  - harga.
- Pencarian harga dapat dilakukan langsung di kolom search, misalnya:
  - `20000` → menu dengan harga ≤ Rp20.000
  - `10000-20000` → menu dalam rentang Rp10.000–Rp20.000
  - `ayam 20000` → menu bertema ayam dengan harga ≤ Rp20.000
- Filter kategori rasa.
- Statistik menu, jenis menu, kategori rasa, dan metode pembayaran.
- Detail UMKM.
- Panel admin untuk **GET, POST, PATCH, DELETE** via NocoDB API v3.

## Menjalankan Project

```bash
npm install
npm run dev
```

Akses user:

```text
http://localhost:5173
```

Akses admin:

```text
http://localhost:5173/admin/login
```

## Konfigurasi `.env`

Salin file `.env.example` menjadi `.env`, lalu isi token dan endpoint yang dibutuhkan.

Minimal konfigurasi:

```env
VITE_USE_NOCODB=true
VITE_NOCODB_TOKEN=token_kamu
VITE_NOCODB_URL_UMKM=...
VITE_NOCODB_URL_MENU=...
```

Konfigurasi yang disarankan untuk demo:

```env
VITE_NOCODB_PAGE_SIZE=100
VITE_NOCODB_LIMIT=100
VITE_NOCODB_MENU_LIMIT=500
VITE_NOCODB_REQUEST_DELAY_MS=200
VITE_NOCODB_FETCH_OPTIONAL_FROM_API=false
VITE_USE_LOCAL_EXPORT_FALLBACK=true
```

## Login Admin Demo

```env
VITE_ADMIN_USERNAME=admin
VITE_ADMIN_PASSWORD=admin123
```

## Catatan

- Data utama user memakai tabel **UMKM** dan **MENU**.
- Tabel master/relasi dapat menggunakan fallback JSON agar demo lebih aman dari error **429 Too Many Requests**.
- Untuk production sungguhan, disarankan memakai backend/perantara agar token tidak terekspos di browser.

## Update V8.7

- Section Favorit diarahkan ke seluruh menu **Best Seller**.
- Grafik estimasi pengunjung dihapus karena datanya terlalu asumtif. Statistik diganti ke jumlah menu per jenis dan distribusi kategori rasa.
- Gambar menu memakai fallback lokal di folder `public/images/menu`, sehingga menu yang belum punya foto tetap tampil rapi.


## Mapping Gambar Menu

Versi ini memakai prioritas gambar sebagai berikut:

1. `foto_url` asli dari tabel/menu, jika ada.
2. Mapping gambar berdasarkan `id_menu`.
3. Mapping gambar berdasarkan `jenis_menu`.
4. Fallback gambar lokal di `public/images/menu`.

Dengan cara ini, menu yang belum punya foto tetap tampil rapi tanpa perlu mengisi foto satu per satu di database.


## Final V9

- Kartu lokasi pada hero section sudah bisa diklik dan mengarah ke Google Maps untuk pencarian Jalan Gelap Nyawang Bandung.
- Judul web, pencarian menu, filter rasa, best seller pagination, statistik menu, dan admin CRUD NocoDB tetap mengikuti versi final sebelumnya.


## Update V9.1

Search utama difokuskan ke data MENU dan harga. Nama UMKM tidak lagi menjadi target keyword utama agar pencarian seperti `bebek` hanya mencari menu yang memang mengandung kata bebek, bukan semua menu dari UMKM bernama Bebek Stallone.


## Update V9.2

Versi ini mempercepat tampilan user page dengan pola **local-first + background sync**:

- data awal langsung diambil dari cache browser atau JSON backup lokal, sehingga tidak muncul data dummy 15 menu terlalu lama;
- data NocoDB tetap disinkronkan di background;
- setelah admin melakukan tambah/edit/hapus data, cache user otomatis dibersihkan dan user page akan refresh otomatis;
- saat tab browser kembali aktif/focus, data juga disinkronkan ulang;
- script `preview` sudah ditambahkan ke `package.json`.

Kalau perubahan dari NocoDB belum langsung terlihat, cukup pindah tab atau balik ke user view. Sistem akan refresh tanpa membuat halaman blank.


## Update V9.3

Hasil rekomendasi/search menu sekarang diurutkan **ascending berdasarkan harga**. Jika harga sama, sistem memprioritaskan menu best seller, lalu mengurutkan berdasarkan nama menu.
