// app/layout.tsx
import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Lexend } from 'next/font/google'
import type React from 'react'
import './globals.css'
import { Providers } from '@/components/providers'

const _lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  title: 'GymFlow - Gestión de Gimnasios',
  description:
    'Sistema de gestión para gimnasios con roles de Admin, Trainer y Member',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`antialiased font-lexend`}>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}