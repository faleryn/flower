/** @type {import('next').NextConfig} */
const nextConfig = {
  // Untuk Vercel deployment, biarkan default (tidak perlu static export)
  // Static export hanya untuk hosting custom seperti Netlify atau GitHub Pages
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
