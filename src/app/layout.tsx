import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Flowers',
  description: 'A gift for Safina',
  icons: {
    icon: '/flowers.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
