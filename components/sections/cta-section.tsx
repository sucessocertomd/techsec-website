import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="relative bg-primary rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558002038-1091a1661116?w=1200&q=80')] bg-cover bg-center opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
          
          <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-20 text-center lg:text-left lg:flex lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Pronto para modernizar a segurança do seu empreendimento?
              </h2>
              <p className="text-gray-300 text-lg mb-0 lg:mb-0">
                Fale com nossos especialistas e receba um projeto customizado sem compromisso.
              </p>
            </div>
            <div className="mt-8 lg:mt-0 flex flex-col sm:flex-row gap-4">
              <Button href="/contato/" variant="secondary" size="lg">
                Solicitar Orçamento
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button href="https://wa.me/551140001234" variant="white" size="lg">
                Falar no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}