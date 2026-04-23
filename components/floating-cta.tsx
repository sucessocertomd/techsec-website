'use client'

import { MessageCircle } from 'lucide-react'

export function FloatingCTA() {
  return (
    <a
      href="https://wa.me/551140001234?text=Olá!%20Gostaria%20de%20um%20orçamento."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-200"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  )
}