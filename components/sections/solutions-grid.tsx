import { Container } from '@/components/ui/container'
import { solucoes } from '@/lib/data'
import { ArrowRight } from 'lucide-react'

export function SolutionsGrid() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Nossas Soluções
          </h2>
          <p className="text-gray-600 text-lg">
            Tecnologia completa para segurança, controle e automação do seu empreendimento.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solucoes.map((solucao) => (
            <a
              key={solucao.slug}
              href={`/solucoes/${solucao.slug}/`}
              className="group relative bg-surface rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={solucao.image}
                  alt={solucao.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                  {solucao.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                  {solucao.description}
                </p>
                <span className="inline-flex items-center text-sm font-medium text-secondary group-hover:text-primary transition-colors">
                  Saiba mais <ArrowRight className="ml-1 w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  )
}