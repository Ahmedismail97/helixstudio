import type { Metadata } from 'next'
import { Space_Grotesk, Space_Mono } from 'next/font/google'
import './globals.css'
import LenisProvider from '@/providers/LenisProvider'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

const spaceMono = Space_Mono({
  variable: '--font-space-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  title: 'HelixStudio — We Build Digital Experiences',
  description:
    'Award-winning creative agency crafting brand identities, web experiences, and digital products that move people.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${spaceGrotesk.variable} ${spaceMono.variable} antialiased bg-bg text-text`}>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  )
}
