# 📦 Panduan Deployment ke Vercel

## Persiapan

1. Pastikan Anda memiliki akun di:
   - [GitHub](https://github.com) 
   - [Vercel](https://vercel.com)

2. Install Git di komputer Anda jika belum ada

## Langkah-langkah Deploy

### Metode 1: Via Vercel Web Interface (Paling Mudah)

1. **Upload ke GitHub:**
   ```bash
   # Di terminal/command prompt, masuk ke folder project
   cd flowers-nextjs
   
   # Initialize git
   git init
   
   # Add semua file
   git add .
   
   # Commit
   git commit -m "Initial commit: Flowers animation for Safina"
   
   # Buat repository baru di GitHub (lewat website)
   # Lalu connect ke repository tersebut
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO-NAME.git
   git push -u origin main
   ```

2. **Deploy di Vercel:**
   - Buka https://vercel.com
   - Login dengan akun GitHub Anda
   - Klik tombol **"Add New..."** → **"Project"**
   - Pilih repository GitHub yang baru dibuat
   - Vercel akan otomatis mendeteksi Next.js
   - Klik **"Deploy"**
   - Tunggu beberapa menit
   - Selesai! Anda akan mendapat URL seperti: `https://nama-project.vercel.app`

### Metode 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (jalankan dari folder project)
cd flowers-nextjs
vercel

# Ikuti instruksi di terminal
# Tekan Enter untuk menggunakan settings default
```

### Metode 3: Drag & Drop

1. Zip folder `flowers-nextjs`
2. Buka https://vercel.com/new
3. Drag & drop file zip ke halaman tersebut
4. Klik Deploy

## Setelah Deploy

- URL website Anda akan menjadi: `https://nama-project.vercel.app`
- Setiap kali Anda push ke GitHub, Vercel akan otomatis update website
- Anda bisa custom domain jika mau

## Troubleshooting

### Error: "routes-manifest.json couldn't be found"

**Penyebab:** Vercel mencari struktur Next.js biasa, bukan static export

**Solusi:**
✅ **Sudah diperbaiki di versi terbaru!**

Config yang benar untuk Vercel (`next.config.js`):
```javascript
const nextConfig = {
  // JANGAN gunakan output: 'export' untuk Vercel
  images: {
    unoptimized: true,
  },
}
```

**Jika masih error:**
1. Di Vercel Dashboard → Project Settings → General
2. Pastikan "Output Directory" **KOSONG** (biarkan auto-detect)
3. Build Command: `npm run build`
4. Install Command: `npm install`
5. Klik "Save" dan "Redeploy"

### Error saat build?
Cek di Vercel dashboard → Project → Deployments → Klik deployment yang error → Lihat logs

### Website tidak muncul?
- Cek apakah build sudah selesai (status: Ready)
- Clear cache browser Anda
- Coba buka di incognito/private mode

### Animasi tidak jalan?
- Pastikan semua file CSS sudah ter-upload
- Cek browser console untuk error (F12)

## Tips

- Gunakan custom domain untuk hasil yang lebih profesional
- Enable analytics di Vercel untuk tracking visitor
- Aktifkan preview deployments untuk testing

## Support

Jika ada masalah, bisa cek:
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)

---

💖 Semoga Safina suka!

## 📌 Deployment ke Platform Lain

Jika ingin deploy ke Netlify, GitHub Pages, atau platform lain, lihat panduan lengkap di **DEPLOYMENT_OPTIONS.md**
