import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = { title: 'Tim Zhuang · Software engineering' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#141719] text-zinc-100 antialiased">{children}</body>
    </html>
  )
}
