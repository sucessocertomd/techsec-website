'use client'

import { Container } from '@/components/ui/container'
import { depoimentos } from '@/lib/data'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % depoimentos.length)
  const prev = () => setCurrent((prev) => (prev - 1 + depoimentos.length) % depoimentos.length)

  const depoimento = depoimentos[current]

  return (
    <section className="py-20 lg:py-28 bg-surface">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-gray-600 text-lg">
            Histórias reais de quem já transformou a segurança do seu condomínio ou empresa.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm border border-gray-100 relative">
            <Quote className="w-12 h-12 text-secondary/20 absolute top-8 left-8" />
            
            <div className="relative z-10 text-center">
              <p className="text-xl lg:text-2xl text-text-primary leading-relaxed mb-8 italic">
                "{depoimento.texto}"
              </p>
              
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  {depoimento.avatar}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-primary">{depoimento.nome}</p>
                  <p className="text-sm text-gray-500">{depoimento.cargo}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="p-2 rounded-full border border-gray-200 hover:bg-primary hover:text-white hover:border-primary transition-colors"
                aria-label="Depoimento anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                {depoimentos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-primary w-6' : 'bg-gray-300'}`}
                    aria-label={`Ir para depoimento ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="p-2 rounded-full border border-gray-200 hover:bg-primary hover:text-white hover:border-primary transition-colors"
                aria-label="Próximo depoimento"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}