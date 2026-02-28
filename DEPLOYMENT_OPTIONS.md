# 🚀 Deployment Options

Project ini bisa di-deploy ke berbagai platform. Pilih sesuai kebutuhan:

---

## 1️⃣ Vercel (RECOMMENDED) ⭐

### Kenapa Vercel?
- ✅ **Paling mudah** - Auto-detect Next.js
- ✅ **Gratis** untuk personal projects
- ✅ **Zero config** - Langsung jalan
- ✅ **Automatic HTTPS**
- ✅ **Global CDN**
- ✅ **Preview deployments** untuk setiap push

### Cara Deploy:

**Metode A: Via GitHub (Recommended)**
1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com)
3. Login dengan GitHub
4. Klik "New Project"
5. Import repository
6. Klik "Deploy" (Vercel auto-detect settings)
7. Done! 🎉

**Metode B: Via CLI**
```bash
npm i -g vercel
vercel login
vercel
```

**Metode C: Drag & Drop**
1. Build locally: `npm run build`
2. Drag `.next` folder ke [vercel.com/new](https://vercel.com/new)

### Vercel Settings:
```
Framework Preset: Next.js
Build Command: npm run build (auto-detected)
Output Directory: (leave empty, auto-detected)
Install Command: npm install (auto-detected)
```

### Custom Domain:
- Vercel gives: `project-name.vercel.app`
- Add custom domain di Project Settings → Domains

---

## 2️⃣ Netlify

### Setup untuk Netlify:

**1. Rename config file:**
```bash
mv next.config.js next.config.vercel.js
mv next.config.static.js next.config.js
```

**2. Build settings di Netlify:**
```
Build command: npm run build
Publish directory: out
```

**3. Deploy:**
- Connect GitHub repository
- Atau drag & drop `out` folder

---

## 3️⃣ GitHub Pages

### Setup untuk GitHub Pages:

**1. Update next.config.js:**
```javascript
// Tambahkan basePath jika repo bukan di root
const nextConfig = {
  output: 'export',
  basePath: '/repo-name', // Ganti dengan nama repo Anda
  images: {
    unoptimized: true,
  },
}
```

**2. Build:**
```bash
npm run build
```

**3. Deploy:**
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add script to package.json
"scripts": {
  "deploy": "gh-pages -d out"
}

# Deploy
npm run deploy
```

**4. Enable GitHub Pages:**
- Repository Settings → Pages
- Source: `gh-pages` branch

---

## 4️⃣ Railway

### Deploy ke Railway:

**1. Install Railway CLI:**
```bash
npm i -g @railway/cli
```

**2. Deploy:**
```bash
railway login
railway init
railway up
```

**3. Settings:**
Railway auto-detects Next.js, tidak perlu config tambahan.

---

## 5️⃣ Render

### Deploy ke Render:

**1. Create new Web Service di [render.com](https://render.com)**

**2. Settings:**
```
Build Command: npm run build
Start Command: npm start
```

**3. Environment:**
```
NODE_VERSION: 18
```

---

## 6️⃣ AWS Amplify

### Deploy ke AWS Amplify:

**1. Connect repository di [AWS Amplify Console](https://console.aws.amazon.com/amplify/)**

**2. Build settings (amplify.yml):**
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm install
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

---

## ⚙️ Configuration Files

### Untuk Vercel (default):
Gunakan `next.config.js` yang ada (tanpa `output: 'export'`)

### Untuk Static Hosting (Netlify, GitHub Pages, dll):
```bash
# Rename files
mv next.config.js next.config.vercel.js
mv next.config.static.js next.config.js
```

---

## 🔍 Perbandingan Platform

| Platform | Kesulitan | Gratis | Auto Deploy | Custom Domain |
|----------|-----------|--------|-------------|---------------|
| **Vercel** | ⭐ Mudah | ✅ Yes | ✅ Yes | ✅ Yes |
| Netlify | ⭐⭐ Mudah | ✅ Yes | ✅ Yes | ✅ Yes |
| Railway | ⭐⭐ Mudah | ✅ Limited | ✅ Yes | ✅ Yes |
| Render | ⭐⭐ Mudah | ✅ Yes | ✅ Yes | ✅ Yes |
| GitHub Pages | ⭐⭐⭐ Sedang | ✅ Yes | ⚠️ Manual | ✅ Yes |
| AWS Amplify | ⭐⭐⭐ Sedang | ⚠️ Limited | ✅ Yes | ✅ Yes |

---

## 🆘 Troubleshooting Deployment

### Vercel Error: "routes-manifest.json not found"
✅ **Sudah diperbaiki!** 
- Gunakan `next.config.js` yang default (tanpa `output: 'export'`)
- Jangan ubah Output Directory di Vercel settings

### Build Failed
```bash
# Test build locally first
npm run build
npm start

# Jika berhasil, push ke repository
git add .
git commit -m "Fix build"
git push
```

### Static Export Error
Jika ingin static export:
```bash
# Use static config
mv next.config.js next.config.vercel.js
mv next.config.static.js next.config.js

# Build
npm run build

# Output akan di folder 'out'
```

---

## 💡 Recommendations

### Untuk Pemula:
👉 **Gunakan Vercel** - Paling mudah dan recommended oleh Next.js

### Untuk Hosting Custom:
👉 **Netlify** - Mudah dan support static export

### Untuk Free Tier Terbesar:
👉 **Vercel** atau **Netlify** - Generous free tier

### Untuk Enterprise:
👉 **AWS Amplify** atau **Vercel Pro**

---

## 📊 Deployment Checklist

Sebelum deploy:
- ✅ Test locally: `npm run build && npm start`
- ✅ Check environment variables (jika ada)
- ✅ Verify all images/assets included
- ✅ Test di berbagai browser
- ✅ Push to GitHub

Setelah deploy:
- ✅ Test URL production
- ✅ Test di mobile
- ✅ Setup custom domain (optional)
- ✅ Enable analytics (optional)
- ✅ Setup monitoring (optional)

---

**Rekomendasi:** Untuk project ini, **Vercel adalah pilihan terbaik** karena zero-configuration dan optimized untuk Next.js! 🚀
