# Fiqriachmada API

REST API untuk website pribadi Fiqri Achmada: mengelola daftar work (portofolio) beserta gambarnya, dan login user.

Dibuat dengan Express 5, Sequelize 6 (MySQL), JWT, dan ImageKit untuk menyimpan gambar.

## Menjalankan di lokal

Butuh Node.js 20.19 atau lebih baru, database MySQL yang mendukung SSL di port 3306, dan akun ImageKit.

1. Install dependensi:

   ```sh
   npm install
   ```

2. Buat file `.env` di root project. Jangan commit file ini.

   ```ini
   NODE_ENV=development
   PORT=9001

   DB_HOST=
   DB_NAME=
   DB_USERNAME=
   DB_PASSWORD=
   # Hanya dipakai sequelize-cli. Kalau diisi, nilainya menimpa DB_* di atas saat migrasi.
   DB_URL=

   IMAGEKIT_PRIVATE_KEY=
   JWT_SECRET_KEY=
   ```

3. Buat tabel:

   ```sh
   npx sequelize-cli db:migrate
   ```

4. Jalankan server di `http://localhost:9001`:

   ```sh
   npm run dev
   ```

### Membuat user pertama

Endpoint tambah user butuh token, jadi user pertama dibuat langsung di database. Buat hash password dulu:

```sh
node -e "require('bcrypt').hash(process.argv[1], 10).then(console.log)" "PasswordKamu1!"
```

Lalu masukkan hasilnya:

```sql
INSERT INTO users (id, username, email, password, created_at, updated_at)
VALUES (UUID(), 'username', 'email@example.com', '<hash>', NOW(), NOW());
```

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm start` | Menjalankan server |
| `npm run dev` | Menjalankan server dan restart otomatis saat kode berubah |
| `npm test` | Menjalankan tes |
| `npm run lint` | Mengecek batas 200 baris per file |

## Autentikasi

Login untuk mendapat token, lalu kirim di header `Authorization`. Token berlaku 1 jam.

```
Authorization: Bearer <token>
```

Nilai `data.token` dari respons login sudah termasuk kata `Bearer`, jadi bisa langsung dipakai sebagai isi header.

## Endpoint

| Method | Path | Token | Fungsi |
|---|---|---|---|
| POST | `/api/user/login` | Tidak | Login |
| POST | `/api/user` | Ya | Tambah user |
| GET | `/api/work` | Tidak | Semua work |
| GET | `/api/work/:id` | Tidak | Satu work |
| POST | `/api/work` | Ya | Tambah work |
| PUT | `/api/work/:id` | Ya | Ubah work |
| DELETE | `/api/work/:id` | Ya | Hapus work beserta gambarnya |

Body bisa dikirim sebagai JSON. Kalau menyertakan gambar, pakai `multipart/form-data`.

### Login

Kirim `password` dengan `username` atau `email`.

```sh
curl -X POST http://localhost:9001/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"username":"username","password":"PasswordKamu1!"}'
```

```json
{
  "status": 200,
  "data": {
    "id": "…",
    "username": "username",
    "email": "email@example.com",
    "token": "Bearer eyJ…"
  }
}
```

### Tambah user

| Field | Wajib | Keterangan |
|---|---|---|
| `username` | Ya | Minimal 6 karakter, harus unik |
| `email` | Ya | Harus unik |
| `password` | Ya | Minimal 8 karakter, berisi huruf besar, huruf kecil, angka, dan salah satu dari `!@#$%^&*` |
| `image` | Tidak | File gambar |

### Tambah dan ubah work

| Field | Wajib | Keterangan |
|---|---|---|
| `name` | Ya | Wajib juga saat mengubah |
| `description` | Tidak | Maksimal 255 karakter |
| `startDate` | Tidak | Tanggal, misalnya `2024-06-06` |
| `endDate` | Tidak | Tanggal |
| `image` | Tidak | File gambar. Saat mengubah, gambar lama diganti |

```sh
curl -X POST http://localhost:9001/api/work \
  -H "Authorization: Bearer <token>" \
  -F "name=Website pribadi" \
  -F "startDate=2024-06-06" \
  -F "image=@gambar.png"
```

### Bentuk data work

`GET /api/work/:id` mengembalikan:

```json
{
  "status": 200,
  "message": "success",
  "data": {
    "id": "…",
    "name": "Website pribadi",
    "description": null,
    "startDate": "2024-06-06T00:00:00.000Z",
    "endDate": null,
    "imageId": "…",
    "createdAt": "…",
    "updatedAt": "…",
    "imageUrl": "https://ik.imagekit.io/…",
    "imageData": {
      "id": "…",
      "workId": "…",
      "imageUrl": "https://ik.imagekit.io/…",
      "createdAt": "…",
      "updatedAt": "…"
    }
  }
}
```

Di `GET /api/work`, `data` berupa array, `imageData` juga berupa array, dan `imageUrl` hanya ada di dalam `imageData`.

## Kode error

| Status | Arti |
|---|---|
| 400 | Data tidak lengkap atau tidak valid |
| 401 | Token tidak dikirim, atau login salah |
| 403 | Token salah atau kedaluwarsa |
| 404 | Work yang diubah atau dihapus tidak ditemukan |
| 500 | Kesalahan server. `GET /api/work/:id` dengan ID yang tidak ada saat ini juga menghasilkan 500 |
