import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Camera, Car, Zap, Phone, FolderOpen } from 'lucide-react'

const quickLinks = [
  { icon: Shield, label: 'Portaria', href: '/solucoes/portaria-remota/' },
  { icon: Camera, label: 'CFTV', href: '/solucoes/cftv-e-cameras/' },
  { icon: Car, label: 'Parking', href: '/solucoes/parking/' },
  { icon: Zap, label: 'Automação', href: '/solucoes/automatizacao/' },
  { icon: Phone, label: 'Interfonia', href: '/solucoes/interfonia/' },
  { icon: FolderOpen, label: 'Projetos', href: '/solucoes/projetos/' },
]

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-surface">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent" />
      
      <Container className="relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              Tecnologia em segurança há 15 anos
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-primary leading-tight mb-6 text-balance">
              Segurança inteligente para{' '}
              <span className="text-secondary">condomínios</span>,{' '}
              <span className="text-secondary">empresas</span> e{' '}
              <span className="text-secondary">residências</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
              Soluções integradas em Portaria Remota, CFTV, Parking, Automação e Interfonia. 
              Proteja seu patrimônio com tecnologia de ponta e suporte especializado.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/contato/" size="lg">
                Solicitar Orçamento
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button href="/projetos/" variant="outline" size="lg">
                Ver Projetos
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <p>+500 condomínios confiam na TechSec</p>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1558002038-1091a1661116?w=800&q=80"
                alt="Centro de monitoramento TechSec"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-semibold text-lg">Central de Monitoramento 24h</p>
                <p className="text-white/80 text-sm">Operadores treinados e tecnologia de ponta</p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-primary">99.9%</p>
                  <p className="text-xs text-gray-500">Uptime garantido</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 md:grid-cols-6 gap-4">
          {quickLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100 hover:border-secondary hover:shadow-md transition-all group"
            >
              <link.icon className="w-6 h-6 text-gray-400 group-hover:text-secondary transition-colors" />
              <span className="text-xs font-medium text-gray-600 group-hover:text-primary">{link.label}</span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  )
}