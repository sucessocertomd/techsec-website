'use client'

import { useState } from 'react'
import { Menu, X, Shield } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/solucoes/portaria-remota/', label: 'Portaria Remota' },
  { href: '/solucoes/cftv-e-cameras/', label: 'CFTV' },
  { href: '/solucoes/parking/', label: 'Parking' },
  { href: '/solucoes/automatizacao/', label: 'Automação' },
  { href: '/solucoes/interfonia/', label: 'Interfonia' },
  { href: '/projetos/', label: 'Projetos' },
  { href: '/sobre/', label: 'Sobre' },
  { href: '/contato/', label: 'Contato' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <Container>
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <Shield className="w-6 h-6 text-secondary" />
            </div>
            <span className="text-xl font-bold text-primary">TechSec</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="/contato/"
              className="bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Solicitar Orçamento
            </a>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </Container>

      <div
        className={cn(
          'lg:hidden border-t border-gray-100 bg-white overflow-hidden transition-all duration-300',
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <Container>
          <nav className="flex flex-col py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-3 text-sm font-medium text-gray-600 hover:bg-surface hover:text-primary rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contato/"
              className="mt-2 bg-primary text-white px-4 py-3 rounded-lg text-sm font-medium text-center"
              onClick={() => setMobileOpen(false)}
            >
              Solicitar Orçamento
            </a>
          </nav>
        </Container>
      </div>
    </header>
  )
}