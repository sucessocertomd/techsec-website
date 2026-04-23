import { Container } from '@/components/ui/container'
import { Shield, Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white/10 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <span className="text-xl font-bold">TechSec</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Tecnologia em segurança e automação para condomínios, empresas e residências. 
              Protegendo o que é seu há mais de 15 anos.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Soluções</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/solucoes/portaria-remota/" className="hover:text-secondary transition-colors">Portaria Remota</a></li>
              <li><a href="/solucoes/cftv-e-cameras/" className="hover:text-secondary transition-colors">CFTV e Câmeras</a></li>
              <li><a href="/solucoes/parking/" className="hover:text-secondary transition-colors">Parking</a></li>
              <li><a href="/solucoes/automatizacao/" className="hover:text-secondary transition-colors">Automatização</a></li>
              <li><a href="/solucoes/interfonia/" className="hover:text-secondary transition-colors">Interfonia</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/sobre/" className="hover:text-secondary transition-colors">Sobre Nós</a></li>
              <li><a href="/projetos/" className="hover:text-secondary transition-colors">Projetos</a></li>
              <li><a href="/contato/" className="hover:text-secondary transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Trabalhe Conosco</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary" />
                <span>(11) 4000-1234</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-secondary" />
                <span>contato@techsec.com.br</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-secondary mt-0.5" />
                <span>Av. Paulista, 1000 - São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p> 2026 TechSec. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </Container>
    </footer>
  )
}