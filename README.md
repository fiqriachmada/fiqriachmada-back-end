# Fiqriachmada API

REST API untuk work (portofolio) dan user di website pribadi Fiqri Achmada. Dibuat dengan Express 5, Sequelize 6 (MySQL), JWT, dan ImageKit.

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
| POST | `/api/public/user/login` | Login dengan `username` atau `email`, dan `password` |

**Protected**, khusus super admin:

| Method | Path | Fungsi |
|---|---|---|
| POST | `/api/protected/work/list` | Semua work, termasuk yang disembunyikan |
| POST | `/api/protected/work/detail/:id` | Satu work, termasuk yang disembunyikan |
| POST | `/api/protected/work/add` | Tambah work |
| POST | `/api/protected/work/update/:id` | Ubah work |
| POST | `/api/protected/work/delete/:id` | Hapus work dan gambarnya |
| POST | `/api/protected/user/add` | Tambah user biasa |

Untuk route protected, kirim `data.token` dari respons login di header. Token berlaku 1 jam.

```
Authorization: Bearer <token>
```

Body berupa JSON, atau `multipart/form-data` kalau menyertakan `image`.

## Pengembangan

- `npm test` menjalankan tes.
- `npm run lint` mengecek batas 200 baris per file.
