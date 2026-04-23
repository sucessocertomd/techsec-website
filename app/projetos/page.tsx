import { Container } from '@/components/ui/container'
import { projetosCases } from '@/lib/data'
import { MapPin } from 'lucide-react'

export const metadata = {
  title: 'Projetos | TechSec',
  description: 'Conheça os projetos de segurança e automação entregues pela TechSec.',
}

export default function ProjetosPage() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-surface">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
              Projetos Entregues
            </h1>
            <p className="text-lg text-gray-600">
              Cases reais de transformação digital em segurança e automação.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projetosCases.map((projeto) => (
              <div key={projeto.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={projeto.image}
                    alt={projeto.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <MapPin className="w-4 h-4" />
                    {projeto.location}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{projeto.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{projeto.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}