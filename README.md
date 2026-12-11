# Fiqriachmada API

REST API untuk work (portofolio), project, blog, dan user di website pribadi Fiqri Achmada. Dibuat dengan Express 5, Sequelize 6 (MySQL), JWT, dan ImageKit.

## Menjalankan

Butuh Node.js 20.19 atau lebih baru.

1. `npm install`
2. Buat file `.env` (jangan di-commit):

   ```ini
   NODE_ENV=development
   PORT=9001
   DB_HOST=
   DB_NAME=
   DB_USERNAME=
   DB_PASSWORD=
   IMAGEKIT_PRIVATE_KEY=
   JWT_SECRET_KEY=
   ```

3. `npm run dev`, lalu buka `http://localhost:9001` untuk melihat semua route dan cara aksesnya.

Struktur database dikelola di luar repo ini.

## Route

**Public**, bisa diakses siapa saja:

| Method | Path | Fungsi |
|---|---|---|
| GET | `/api/public/work` | Semua work yang ditampilkan |
| GET | `/api/public/work/:id` | Satu work |
| GET | `/api/public/project` | Semua project yang aktif |
| GET | `/api/public/project/:id` | Satu project |
| GET | `/api/public/blog` | Semua blog berstatus `PUBLISHED`, tanpa `content` |
| GET | `/api/public/blog/:id` | Satu blog, dengan `content` |
| POST | `/api/public/user/login` | Login dengan `username` atau `email`, dan `password` |

**Protected**, khusus super admin:

| Method | Path | Fungsi |
|---|---|---|
| POST | `/api/protected/work/list` | Semua work, termasuk yang disembunyikan |
| POST | `/api/protected/work/detail/:id` | Satu work, termasuk yang disembunyikan |
| POST | `/api/protected/work/add` | Tambah work |
| POST | `/api/protected/work/update/:id` | Ubah work |
| POST | `/api/protected/work/delete/:id` | Hapus work dan gambarnya |
| POST | `/api/protected/project/list` | Semua project, termasuk yang tidak aktif |
| POST | `/api/protected/project/detail/:id` | Satu project |
| POST | `/api/protected/blog/list` | Semua blog, termasuk draft |
| POST | `/api/protected/blog/detail/:id` | Satu blog, termasuk draft |
| POST | `/api/protected/user/add` | Tambah user biasa |

Untuk route protected, kirim `data.token` dari respons login di header. Token berlaku 1 jam.

```
Authorization: Bearer <token>
```

Body berupa JSON, atau `multipart/form-data` kalau menyertakan `image`.

## Paginasi, cari, dan urut

Berlaku untuk semua route daftar. Kirim lewat query, atau lewat body untuk route protected.

| Parameter | Keterangan |
|---|---|
| `page` | Halaman, default 1 |
| `limit` | Jumlah per halaman, default 10, maksimal 100 |
| `order` | `asc` atau `desc` |
| `sortBy` | Work: `name`, `position`, `startDate`, `endDate`, `sortOrder`. Project: `title`, `description`. Blog: `title`, `excerpt`, `publishedAt`. Semuanya juga bisa `createdAt` dan `updatedAt` |
| Nama kolom | Mencari sebagian teks. Work: `name`, `position`, `description`. Project: `title`, `description`. Blog: `title`, `excerpt` |

Contoh: `/api/public/project?page=1&limit=5&title=web&sortBy=updatedAt&order=desc`

Respons berisi `data` dan `pagination` (`page`, `limit`, `total`, `totalPages`).

## Deploy

Pakai `Dockerfile` di root, port `9001` (HTTP). Isi variabel `DB_*`, `IMAGEKIT_PRIVATE_KEY`, dan `JWT_SECRET_KEY` di hosting. Server tidak bisa mulai tanpa `IMAGEKIT_PRIVATE_KEY`.

Untuk Render, pilih **New → Blueprint** lalu repo ini. Konfigurasinya diambil dari `render.yaml`, dan `JWT_SECRET_KEY` dibuat otomatis.

## Pengembangan

- `npm test` menjalankan tes.
- `npm run route-dates` memperbarui tanggal route di halaman utama. Jalankan sebelum commit kalau controller berubah.
- `npm run lint` mengecek batas 200 baris per file.
