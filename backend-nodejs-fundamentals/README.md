# Backend Node.js Fundamentals

Project ini dibuat untuk mempelajari dasar-dasar Backend menggunakan Node.js dan JavaScript Asynchronous.

# Tujuan Project

- Memahami perbedaan synchronous dan asynchronous JavaScript.
- Memahami Promise, async/await, dan try/catch.
- Membaca dan menulis data menggunakan file JSON.
- Memahami konsep HTTP Request dan HTTP Response.
- Membuat server HTTP sederhana menggunakan Node.js.
- Membuat API inventaris dengan fitur CRUD.

# Teknologi yang Digunakan

- JavaScript
- Node.js
- HTTP Module
- FS/Promises
- JSON

Project ini menggunakan module bawaan Node.js tanpa Express, database, framework, maupun library eksternal.

# Struktur Folder

```text
backend-nodejs-fundamentals/
│
├── package.json
│
├── data/
│   └── assets.json
│
└── src/
    ├── async-practice.js
    ├── file-practice.js
    └── server.js
```

# Penjelasan File

# 1. async-practice.js
Digunakan untuk latihan asynchronous JavaScript, seperti:
- Promise
- then() dan catch()
- async/await
- try/catch
- Simulasi mengambil data inventaris dengan waktu tunggu.

# 2. file-practice.js
Digunakan untuk mengelola data inventaris dalam file JSON, seperti:
- Membaca data menggunakan readFile().
- Mengubah JSON menjadi JavaScript Object menggunakan JSON.parse().
- Menambahkan data barang.
- Menyimpan data menggunakan writeFile().
- Mengubah JavaScript Object menjadi JSON menggunakan JSON.stringify().

# 3. server.js
Digunakan untuk membuat server HTTP dan API inventaris dengan fitur:
- GET: Menampilkan data barang.
- POST: Menambahkan barang.
- PATCH: Mengubah data barang.
- DELETE: Menghapus barang.

# 4. assets.json
Digunakan untuk menyimpan data inventaris dalam bentuk JSON.

# Cara Menjalankan Project

Pastikan Node.js sudah terpasang di laptop.

Buka terminal VS Code, kemudian masuk ke folder project:

```bash
cd backend-nodejs-fundamentals
```

Jalankan latihan asynchronous:

```bash
node src/async-practice.js
```

Jalankan latihan file JSON:

```bash
node src/file-practice.js
```

Jalankan server HTTP:

```bash
node src/server.js
```

Jika berhasil, server berjalan pada:

```text
http://localhost:3000
```

# Daftar Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/` | Mengecek server |
| GET | `/assets` | Menampilkan semua barang |
| GET | `/assets/1` | Menampilkan barang berdasarkan ID |
| GET | `/assets?category=Elektronik` | Memfilter berdasarkan kategori |
| POST | `/assets` | Menambahkan barang |
| PATCH | `/assets/1` | Mengubah data barang |
| DELETE | `/assets/1` | Menghapus barang |

# HTTP Status Code

| Status Code | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 400 | Request atau data tidak valid |
| 404 | Data atau endpoint tidak ditemukan |
| 500 | Terjadi kesalahan pada server |

# Kesimpulan

Melalui project Backend Node.js Fundamentals ini, saya belajar dasar-dasar asynchronous JavaScript, pengelolaan file JSON, serta cara kerja HTTP Request dan Response.

Saya juga belajar membuat server HTTP sederhana dan API inventaris menggunakan Node.js tanpa Express. Dengan project ini, saya memahami bagaimana data dibaca, ditambahkan, diubah, dihapus, dan dikirim kembali dalam bentuk JSON.

---

Project: Backend Node.js Fundamentals  
Bahasa Pemrograman: JavaScript  
Runtime: Node.js