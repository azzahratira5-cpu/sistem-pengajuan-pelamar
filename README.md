# TALITI

Telaah Administrasi Layanan Interaktif, Terukur, dan Integratif: Sistem Pemeriksaan Kelengkapan Persyaratan Pelayanan Administrasi Berbasis Checklist Digital.

Frontend React/Vite menggunakan Netlify Functions sebagai backend dan PostgreSQL untuk akun, sesi, permohonan, serta dokumen. Email OTP dan notifikasi dikirim melalui SMTP.

## Konfigurasi backend

1. Hubungkan repositori ke Netlify. Build command adalah `npm run build`, direktori publish `dist`, dan Functions berada di `netlify/functions`.
2. Sediakan PostgreSQL yang menerima koneksi dari Netlify Functions. Tabel dibuat otomatis oleh API saat pertama dipanggil.
3. Tambahkan variabel berikut pada **Site configuration → Environment variables** di Netlify:
   - `DATABASE_URL`: URL koneksi PostgreSQL dengan TLS.
   - `OTP_PEPPER`: rahasia acak kuat untuk meng-hash OTP.
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`: konfigurasi SMTP. Untuk port 465 gunakan `SMTP_SECURE=true`; untuk port 587 gunakan `false` (STARTTLS diwajibkan). Pastikan akun/layanan SMTP mengizinkan pengiriman ke alamat penerima; mode sandbox dapat membatasi penerima hanya ke alamat yang telah diverifikasi.
   - `MAIL_FROM`: alamat pengirim yang telah diverifikasi oleh penyedia email.
   - `BOOTSTRAP_TOKEN`: rahasia sementara untuk membuat akun Petugas pertama.
4. Deploy ulang setelah mengatur variabel. Untuk lokal, salin `.env.example` menjadi `.env`, isi variabel dengan kredensial pengembangan, lalu jalankan `npm run dev`. Jangan commit `.env` atau membagikan rahasianya.
5. Buat akun Petugas melalui `POST /api/admin/staff`, dengan header `x-bootstrap-token` dan JSON berisi `name`, `email` (`salsanabilaaa012@gmail.com` atau `230660221021@student.unsap.ac.id`), serta `password` minimal 8 karakter yang mengandung huruf dan angka. Akses Petugas dibatasi ke dua alamat tersebut. Setelah akun berhasil dibuat, hapus `BOOTSTRAP_TOKEN` dari environment Netlify dan deploy ulang.

Verifikasi koneksi database melalui `GET /api/health`. Jalankan `npm run build` untuk membangun frontend dan `npm run build:functions` untuk memeriksa bundel Functions.

## Perilaku penting

- Pelamar dan Petugas memiliki jalur masuk terpisah. Login memerlukan OTP email; OTP berlaku lima menit dan maksimal lima kali percobaan. Login, permintaan OTP, dan reset kata sandi Petugas hanya menerima `salsanabilaaa012@gmail.com` dan `230660221021@student.unsap.ac.id`.
- Nama dan peran akun tidak dapat diubah melalui API profil. Perubahan nomor telepon, alamat, dan preferensi email disimpan di PostgreSQL.
- Status publik memerlukan ID permohonan dan alamat email yang terdaftar.
- Dokumen PDF/JPG/PNG maksimal 2 MB per berkas disimpan di PostgreSQL. Dokumen dapat dikirim ke alamat email akun melalui fitur kirim dokumen.
- Jika SMTP atau PostgreSQL belum dikonfigurasi, endpoint terkait mengembalikan kesalahan; aplikasi tidak memakai penyimpanan browser sebagai pengganti backend.
