# Fate/Drifting Tides: Vercel + Blob

Struktur: `index.html`, `package.json`, `api/` (data, login, upload, _auth).

1. Upload folder ini ke repo GitHub, lalu Import Project di Vercel (tanpa framework/build).
2. Di project Vercel: Storage > Create > Blob (akses Public), lalu Connect ke project.
   Ini otomatis mengisi `BLOB_READ_WRITE_TOKEN`.
3. Settings > Environment Variables, tambahkan:
   - `ADMIN_PASSWORD` : password admin kamu
   - `SESSION_SECRET` : teks acak panjang (opsional, tapi disarankan)
4. Redeploy. Buka situs, klik "Masuk admin", lalu atur semuanya lewat Page Setup.

Cara kerja: data situs disimpan sebagai `site-data.json` di Blob, foto diunggah ke Blob
dan disimpan sebagai URL. Pengunjung membaca data dari `/api/data`; menyimpan dan upload
butuh token dari `/api/login`.
