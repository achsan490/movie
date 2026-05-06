# TMDB API Setup Guide

Panduan lengkap untuk setup dan menggunakan TMDB API di aplikasi movie streaming ini.

## 1. Mendaftar TMDB API Key

### Langkah-langkah:

1. **Buat Akun TMDB**
   - Kunjungi [https://www.themoviedb.org/signup](https://www.themoviedb.org/signup)
   - Daftar dengan email Anda
   - Verifikasi email Anda

2. **Request API Key**
   - Login ke akun TMDB Anda
   - Kunjungi [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
   - Klik "Request an API Key"
   - Pilih "Developer" (untuk penggunaan non-komersial)
   - Isi form aplikasi:
     - Application Name: Nama aplikasi Anda
     - Application URL: URL aplikasi (bisa localhost untuk development)
     - Application Summary: Deskripsi singkat aplikasi

3. **Copy API Credentials**
   Setelah disetujui, Anda akan mendapatkan:
   - **API Key (v3 auth)**: String panjang untuk REST API
   - **API Read Access Token (v4 auth)**: Bearer token untuk autentikasi modern

## 2. Setup Environment Variables

1. **Copy file example**
   ```bash
   cp .env.local.example .env.local
   ```

2. **Edit `.env.local`**
   Buka file `.env.local` dan masukkan API credentials Anda:
   ```env
   # Gunakan salah satu dari kedua opsi ini:
   
   # Option 1: API Read Access Token (Recommended)
   NEXT_PUBLIC_TMDB_API_READ_ACCESS_TOKEN=your_actual_token_here
   
   # Option 2: API Key (Alternative)
   NEXT_PUBLIC_TMDB_API_KEY=your_actual_api_key_here
   
   # Image base URL (tidak perlu diubah)
   NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
   ```

3. **Restart Development Server**
   ```bash
   npm run dev
   ```

## 3. Fitur yang Tersedia

Aplikasi ini menggunakan TMDB API untuk:

- ✅ **Homepage**: Trending movies, popular movies, movies by genre
- ✅ **Search**: Real-time search dengan debouncing
- ✅ **Movie Details**: Informasi lengkap film, cast, crew, trailers
- ✅ **Images**: Poster dan backdrop berkualitas tinggi dari TMDB

## 4. API Rate Limits

TMDB API memiliki rate limits:
- **40 requests per 10 seconds** untuk authenticated requests
- Aplikasi ini menggunakan caching untuk mengurangi API calls:
  - Homepage data: cached 1 hour
  - Movie details: cached 24 hours
  - Search results: tidak di-cache (real-time)

## 5. Troubleshooting

### Error: "TMDB API error: 401"
**Penyebab**: API key atau token tidak valid
**Solusi**: 
- Pastikan Anda sudah copy API credentials dengan benar
- Pastikan tidak ada spasi di awal/akhir token
- Restart development server setelah mengubah `.env.local`

### Error: "TMDB API error: 429"
**Penyebab**: Terlalu banyak requests (rate limit exceeded)
**Solusi**:
- Tunggu beberapa detik sebelum request lagi
- Aplikasi sudah menggunakan caching untuk mengurangi ini

### Images tidak muncul
**Penyebab**: Image path dari TMDB null atau invalid
**Solusi**:
- Aplikasi sudah memiliki fallback ke placeholder images
- Periksa console untuk error messages

### Search tidak menampilkan hasil
**Penyebab**: 
- API key belum di-set
- Query terlalu pendek
**Solusi**:
- Pastikan API credentials sudah di-set dengan benar
- Coba search dengan kata kunci yang lebih spesifik

## 6. Development Tips

### Testing dengan API Key berbeda
Jika Anda ingin test dengan API key berbeda:
1. Edit `.env.local`
2. Restart development server
3. Clear browser cache jika perlu

### Melihat API Responses
Buka browser DevTools → Network tab untuk melihat:
- Request ke TMDB API
- Response data
- Error messages

### Dokumentasi TMDB API
- [TMDB API Documentation](https://developer.themoviedb.org/docs)
- [API Reference](https://developer.themoviedb.org/reference/intro/getting-started)

## 7. Production Deployment

Saat deploy ke production (Vercel, Netlify, dll):

1. **Set Environment Variables di Platform**
   - Tambahkan `NEXT_PUBLIC_TMDB_API_READ_ACCESS_TOKEN` atau `NEXT_PUBLIC_TMDB_API_KEY`
   - Tambahkan `NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p`

2. **Vercel Deployment**
   ```bash
   vercel env add NEXT_PUBLIC_TMDB_API_READ_ACCESS_TOKEN
   ```
   Atau melalui Vercel Dashboard → Settings → Environment Variables

3. **Redeploy**
   Setelah menambahkan environment variables, redeploy aplikasi

## 8. Catatan Penting

⚠️ **Jangan commit `.env.local` ke Git!**
- File ini sudah ada di `.gitignore`
- Hanya commit `.env.local.example` sebagai template

⚠️ **API Key adalah rahasia!**
- Jangan share API key di public
- Jangan hardcode di source code
- Gunakan environment variables

✅ **Best Practices**
- Gunakan API Read Access Token (v4) untuk keamanan lebih baik
- Implementasikan caching untuk mengurangi API calls
- Handle errors dengan graceful fallbacks
