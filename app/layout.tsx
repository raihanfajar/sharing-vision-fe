import type { Metadata } from 'next'
import './globals.css'
import Providers from '@/src/components/Providers'
import Sidebar from '@/src/components/layout/Sidebar'

export const metadata: Metadata = {
  title: 'Post Article Dashboard | Sharing Vision',
  description: 'Manage, create and preview your articles with ease.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex font-sans">
        <Providers>
          <Sidebar />
          <main className="flex-1 min-h-screen bg-background overflow-auto">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}
