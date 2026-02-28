# 🔧 Troubleshooting Guide

## NPM Warnings Saat Install

### ⚠️ Peringatan yang Muncul

Saat menjalankan `npm install`, Anda mungkin melihat peringatan seperti:

```
npm warn deprecated inflight@1.0.6
npm warn deprecated eslint@8.57.1
npm warn deprecated next@14.1.0
```

### ✅ Apakah Ini Bahaya?

**TIDAK BAHAYA!** Ini hanya peringatan bahwa beberapa package sudah ada versi yang lebih baru.

### 🔄 Solusi

Package.json sudah diupdate ke versi terbaru:
- Next.js: **15.1.6** (versi stabil terbaru)
- React: **19.0.0** (versi terbaru)
- ESLint: **9** (versi terbaru)

**Cara menggunakan versi baru:**

1. **Hapus node_modules dan package-lock.json:**
   ```bash
   rm -rf node_modules package-lock.json
   ```

2. **Install ulang:**
   ```bash
   npm install
   ```

3. **Selesai!** Tidak ada warning lagi.

## Common Issues & Fixes

### 0. CSS Modules Syntax Error

**Problem:** Error "Selector is not pure (pure selectors must contain at least one local class or id)"

**Cause:** CSS Modules tidak mengizinkan global selectors seperti `*` atau `body`

**Solution:**
✅ **Sudah diperbaiki!** Global styles sudah dipindahkan ke `globals.css`, dan CSS modules hanya menggunakan class-based selectors.

Jika masih muncul error:
```bash
# Clear cache dan rebuild
rm -rf .next
npm run dev
```

### 1. Build Error di Vercel

**Problem:** Build gagal dengan error TypeScript atau ESLint

**Solution:**
```bash
# Test build di local dulu
npm run build

# Jika ada error, perbaiki dulu
# Baru deploy ke Vercel
```

### 2. Animasi Tidak Jalan

**Problem:** Bunga tidak beranimasi

**Solutions:**
- Clear browser cache (Ctrl+F5 atau Cmd+Shift+R)
- Cek browser console (F12) untuk error
- Pastikan JavaScript enabled di browser
- Coba browser lain (Chrome/Firefox)

### 3. CSS Tidak Load

**Problem:** Tampilan berantakan, tidak ada warna

**Solutions:**
- Hard refresh (Ctrl+Shift+R)
- Check di Vercel dashboard apakah build sukses
- Pastikan semua file CSS ada di folder `src/styles/`

### 4. Port 3000 Already in Use

**Problem:** Error saat `npm run dev`

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Atau gunakan port lain
npm run dev -- -p 3001
```

### 5. Module Not Found Error

**Problem:** Error `Cannot find module 'xyz'`

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### 6. Vercel Deployment Failed

**Problem:** Deploy gagal di Vercel

**Solutions:**

**A. Error: "routes-manifest.json not found"**
✅ **Sudah diperbaiki!**

Pastikan `next.config.js` TIDAK menggunakan `output: 'export'`:
```javascript
// ✅ BENAR untuk Vercel
const nextConfig = {
  images: { unoptimized: true },
}

// ❌ SALAH untuk Vercel
const nextConfig = {
  output: 'export', // <- Hapus ini!
  images: { unoptimized: true },
}
```

**B. Vercel Settings:**
- Framework Preset: **Next.js** ✅
- Build Command: `npm run build` (auto)
- Output Directory: **(kosongkan)** ✅
- Install Command: `npm install` (auto)

**C. Check build logs:**
- Buka Vercel Dashboard
- Klik project → Deployments
- Klik deployment yang failed
- Baca error logs

**B. Common fixes:**
```bash
# Pastikan build success di local
npm run build

# Jika success, commit & push ulang
git add .
git commit -m "Fix build"
git push
```

**C. Vercel settings:**
- Framework Preset: **Next.js**
- Build Command: `npm run build`
- Output Directory: (kosongkan, auto-detect)

### 7. Images Not Loading

**Problem:** Gambar tidak muncul

**Solution:**
- Pastikan `flowers.png` ada di folder `public/`
- Check path di kode: `/flowers.png` (bukan `./flowers.png`)
- Vercel auto-optimizes images

### 8. Slow Loading

**Problem:** Website lambat loading

**Solutions:**
- Enable Vercel Analytics untuk monitor
- Check Lighthouse score (F12 → Lighthouse)
- Vercel auto-optimizes, tapi bisa:
  - Enable compression
  - Use CDN (Vercel sudah include)
  - Optimize images lebih lanjut

## NPM Commands Cheat Sheet

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Run linter
npm run lint

# Update all packages
npm update

# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Git Commands Cheat Sheet

```bash
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push

# Pull latest changes
git pull

# Check current branch
git branch

# Create new branch
git checkout -b new-branch-name
```

## Browser Console Debugging

Press **F12** or **Right-click → Inspect** to open DevTools:

- **Console tab:** See JavaScript errors
- **Network tab:** Check if files loading
- **Elements tab:** Inspect HTML/CSS
- **Lighthouse tab:** Performance audit

## Still Need Help?

### Resources:
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Support](https://vercel.com/support)

### Search for Errors:
1. Copy error message
2. Google: "nextjs [error message]"
3. Check Stack Overflow
4. Check GitHub Issues

### Check Versions:
```bash
node --version    # Should be 18.17 or higher
npm --version     # Should be 9 or higher
```

## Prevention Tips

✅ **Always test locally before deploy:**
```bash
npm run build
npm start
```

✅ **Keep dependencies updated:**
```bash
npm update
```

✅ **Use version control:**
```bash
git add .
git commit -m "Working version"
```

✅ **Check Vercel status:**
- https://vercel-status.com

---

💡 **Pro Tip:** Kebanyakan masalah bisa diselesaikan dengan:
1. Clear cache
2. Reinstall dependencies
3. Check browser console
4. Read error messages carefully

Semoga membantu! 🚀
