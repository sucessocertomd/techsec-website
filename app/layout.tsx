import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { FloatingCTA } from '@/components/floating-cta'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TechSec | Segurança e Automação Inteligente',
  description: 'Soluções em Portaria Remota, CFTV, Parking, Automação, Interfonia e Projetos de segurança para condomínios e empresas.',
  keywords: 'portaria remota, cftv, câmeras de segurança, estacionamento inteligente, automação predial, interfonia',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  )
}