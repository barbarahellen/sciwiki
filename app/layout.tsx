import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'SciWiki - A Marketplace for Open Science Projects',
    template: '%s | SciWiki'
  },
  description: 'Connect with open science projects worldwide. Share knowledge, collaborate, and contribute to open source science initiatives.',
  keywords: 'open science, open source, scientific projects, collaboration, research',
  authors: [{ name: 'Lovelaces Team' }],
  creator: 'Lovelaces Team',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://sciwiki.vercel.app',
    title: 'SciWiki - Open Science Projects Marketplace',
    description: 'Connect with open science projects worldwide',
    siteName: 'SciWiki',
    images: [
      {
        url: '/img/imagem.svg',
        width: 1200,
        height: 630,
        alt: 'SciWiki - Open Science Projects',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SciWiki - Open Science Projects Marketplace',
    description: 'Connect with open science projects worldwide',
    images: ['/img/imagem.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}