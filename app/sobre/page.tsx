import { Container } from '@/components/ui/container'
import { Shield, Users, Award, Target } from 'lucide-react'

export const metadata = {
  title: 'Sobre | TechSec',
  description: 'Conheça a TechSec, empresa especialista em segurança e automação há mais de 15 anos.',
}

const valores = [
  {
    icon: Shield,
    title: 'Segurança em Primeiro Lugar',
    desc: 'Protegemos o patrimônio e a tranquilidade dos nossos clientes com tecnologia de ponta.'
  },
  {
    icon: Users,
    title: 'Foco no Cliente',
    desc: 'Entendemos as necessidades específicas de cada empreendimento para entregar a melhor solução.'
  },
  {
    icon: Award,
    title: 'Excelência Técnica',
    desc: 'Equipe certificada e em constante atualização nas mais recentes tecnologias do mercado.'
  },
  {
    icon: Target,
    title: 'Inovação Contínua',
    desc: 'Investimos em pesquisa e desenvolvimento para oferecer sempre o que há de mais moderno.'
  }
]

export default function SobrePage() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-surface">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
                Há 15 anos protegendo o que é seu
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                A TechSec nasceu com a missão de democratizar o acesso à tecnologia de segurança 
                para condomínios e empresas. Dois anos depois, expandimos para automação predial, 
                criando ecossistemas integrados de proteção e conforto.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Hoje somos referência em soluções de Portaria Remota, CFTV, Parking, Automação e 
                Interfonia, com mais de 500 empreendimentos atendidos e 50 mil moradores protegidos.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="text-3xl font-bold text-secondary mb-1">500+</div>
                  <div className="text-sm text-gray-600">Condomínios atendidos</div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="text-3xl font-bold text-secondary mb-1">50k+</div>
                  <div className="text-sm text-gray-600">Moradores protegidos</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="text-3xl font-bold text-secondary mb-1">200+</div>
                  <div className="text-sm text-gray-600">Projetos entregues</div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="text-3xl font-bold text-secondary mb-1">15+</div>
                  <div className="text-sm text-gray-600">Anos de mercado</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
              Nossos Valores
            </h2>
            <p className="text-gray-600 text-lg">
              Princípios que guiam cada projeto e relacionamento.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valores.map((valor) => (
              <div key={valor.title} className="bg-surface rounded-2xl p-8 border border-gray-100 text-center hover:shadow-md transition-shadow">
                <div className="bg-primary w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <valor.icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-3">{valor.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{valor.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-surface">
        <Container>
          <div className="bg-primary rounded-3xl p-8 lg:p-16 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Faça parte da nossa história
            </h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Seja como cliente, parceiro ou colaborador. Estamos sempre em busca de 
              excelência e inovação no mercado de segurança.
            </p>
            <a
              href="/contato/"
              className="inline-flex items-center bg-secondary text-primary px-8 py-4 rounded-lg font-medium hover:bg-secondary/90 transition-colors"
            >
              Entre em Contato
            </a>
          </div>
        </Container>
      </section>
    </>
  )
}