import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Flying Modi — Vote Chori',
  description: 'Choose your player and opponent in Flying Modi.',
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

