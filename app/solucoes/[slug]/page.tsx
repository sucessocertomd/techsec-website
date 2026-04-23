import { solucoes } from '@/lib/data'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { ArrowRight, Check } from 'lucide-react'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return solucoes.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const solucao = solucoes.find((s) => s.slug === params.slug)
  if (!solucao) return { title: 'Solução não encontrada' }
  return {
    title: `${solucao.title} | TechSec`,
    description: solucao.description,
  }
}

export default function SolucaoPage({ params }: { params: { slug: string } }) {
  const solucao = solucoes.find((s) => s.slug === params.slug)
  if (!solucao) notFound()

  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-surface">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-sm font-medium text-primary mb-6">
                Solução TechSec
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-primary leading-tight mb-6">
                {solucao.headline}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {solucao.description}
              </p>
              <Button href="/contato/" size="lg">
                {solucao.cta}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={solucao.image}
                alt={solucao.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white">
        <Container>
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {solucao.benefits.map((benefit) => (
              <div key={benefit.label} className="bg-surface rounded-xl p-8 text-center border border-gray-100">
                <div className="text-4xl font-bold text-secondary mb-2">{benefit.stat}</div>
                <div className="text-gray-600 font-medium">{benefit.label}</div>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              O que está incluído
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {solucao.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-surface rounded-lg">
                  <div className="bg-secondary/10 p-1 rounded-full mt-0.5">
                    <Check className="w-4 h-4 text-secondary" />
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-primary">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Quer implementar {solucao.title.toLowerCase()} no seu empreendimento?
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Nossos especialistas estão prontos para desenvolver um projeto customizado para você.
            </p>
            <Button href="/contato/" variant="secondary" size="lg">
              Solicitar Orçamento Agora
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}