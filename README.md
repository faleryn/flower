# Flowers Gift - Next.js

Proyek Next.js yang menampilkan animasi bunga interaktif sebagai hadiah untuk Safina.

## 🎯 Tech Stack

- **Next.js 15.1.6** (Latest stable version)
- **React 19** (Latest version)
- **TypeScript 5**
- **CSS Modules**

## 🚀 Deploy ke Vercel

### Cara Deploy:

1. **Push ke GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/repo-name.git
   git push -u origin main
   ```

2. **Deploy di Vercel:**
   - Buka [vercel.com](https://vercel.com)
   - Login dengan GitHub
   - Klik "New Project"
   - Import repository GitHub Anda
   - Vercel akan otomatis detect Next.js configuration
   - Klik "Deploy"

3. **Atau Deploy via Vercel CLI:**
   ```bash
   npm i -g vercel
   vercel login
   vercel
   ```

## 💻 Development

Install dependencies:
```bash
npm install
```

> **Note:** Jika muncul npm warnings saat install, itu normal dan tidak berbahaya. Package sudah menggunakan versi terbaru yang aman. Lihat `TROUBLESHOOTING.md` untuk detail.

Run development server:
```bash
npm run dev
```

Build untuk production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## 📁 Struktur Project

```
flowers-nextjs/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Halaman utama
│   │   ├── layout.tsx        # Root layout
│   │   ├── globals.css       # Global styles
│   │   └── flower/
│   │       └── page.tsx      # Halaman animasi bunga
│   └── styles/
│       ├── home.module.css   # Styles untuk home
│       └── flower.module.css # Styles untuk flower animation
├── public/
│   └── flowers.png           # Favicon
├── package.json
├── next.config.js
└── tsconfig.json
```

## 🎨 Features

- ✨ Animasi bunga interaktif
- 📱 Responsive design
- ⚡ Optimized untuk Vercel
- 🎭 Smooth transitions
- 💫 Glowing text effects

## 📝 Credits

- Code animation by: [mdusmanansari](https://codepen.io/mdusmanansari/pen/BamepLe)
- Converted to Next.js for deployment

## 💖 Made with Love

Hadiah spesial untuk Safina dari Ael
