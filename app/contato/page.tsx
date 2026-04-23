import { Container } from '@/components/ui/container'
import { ContactForm } from '@/components/sections/contact-form'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export const metadata = {
  title: 'Contato | TechSec',
  description: 'Entre em contato com a TechSec para solicitar um orçamento de segurança e automação.',
}

export default function ContatoPage() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-surface">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
              Fale com a gente
            </h1>
            <p className="text-lg text-gray-600">
              Solicite um orçamento ou tire suas dúvidas. Retornamos em até 2 horas úteis.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white">
        <Container>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-primary mb-6">Informações de Contato</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-surface p-3 rounded-lg">
                      <Phone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium text-primary">Telefone</p>
                      <p className="text-gray-600">(11) 4000-1234</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-surface p-3 rounded-lg">
                      <Mail className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium text-primary">E-mail</p>
                      <p className="text-gray-600">contato@techsec.com.br</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-surface p-3 rounded-lg">
                      <MapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium text-primary">Endereço</p>
                      <p className="text-gray-600">Av. Paulista, 1000<br />São Paulo, SP</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-surface p-3 rounded-lg">
                      <Clock className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium text-primary">Horário</p>
                      <p className="text-gray-600">Seg - Sex: 8h às 18h<br />Sáb: 9h às 13h</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-2xl p-6 border border-gray-100">
                <h4 className="font-bold text-primary mb-2">Atendimento Emergencial</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Clientes com contrato de manutenção possuem suporte 24h via WhatsApp.
                </p>
                <a
                  href="https://wa.me/551140001234"
                  className="inline-flex items-center text-sm font-medium text-secondary hover:text-primary transition-colors"
                >
                  Falar no WhatsApp →
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}