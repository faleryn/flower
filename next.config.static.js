/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Untuk static hosting seperti GitHub Pages atau Netlify
  // Rename file ini menjadi next.config.js jika ingin static export
}

module.exports = nextConfig
