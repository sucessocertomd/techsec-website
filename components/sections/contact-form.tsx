'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Check, Loader2 } from 'lucide-react'

const solutionTypes = [
  'Portaria Remota',
  'CFTV e Câmeras',
  'Parking',
  'Automação',
  'Interfonia',
  'Projeto Personalizado'
]

const propertyTypes = [
  'Condomínio Residencial',
  'Condomínio Comercial',
  'Empresa',
  'Residência',
  'Incorporadora/Construtora',
  'Outro'
]

export function ContactForm() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    solutionType: '',
    propertyType: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setLoading(false)
    setSuccess(true)
  }

  if (success) {
    return (
      <div className="bg-surface rounded-2xl p-12 text-center border border-gray-100">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-primary mb-2">Mensagem enviada!</h3>
        <p className="text-gray-600">
          Obrigado pelo contato. Nossa equipe retornará em até 2 horas úteis.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
              {s}
            </div>
            {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-primary' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <h3 className="text-xl font-bold text-primary mb-4">Seus dados</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome completo</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
              placeholder="Seu nome"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
              placeholder="seu@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / WhatsApp</label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
              placeholder="(11) 99999-9999"
            />
          </div>
          <Button type="button" onClick={() => setStep(2)} className="w-full mt-4">
            Próximo
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <h3 className="text-xl font-bold text-primary mb-4">Sobre o projeto</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Solução de interesse</label>
            <select
              name="solutionType"
              required
              value={formData.solutionType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white"
            >
              <option value="">Selecione uma opção</option>
              {solutionTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de empreendimento</label>
            <select
              name="propertyType"
              required
              value={formData.propertyType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white"
            >
              <option value="">Selecione uma opção</option>
              {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
              Voltar
            </Button>
            <Button type="button" onClick={() => setStep(3)} className="flex-1">
              Próximo
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <h3 className="text-xl font-bold text-primary mb-4">Detalhes adicionais</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem (opcional)</label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all resize-none"
              placeholder="Conte-nos mais sobre sua necessidade..."
            />
          </div>
          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1">
              Voltar
            </Button>
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Enviar Solicitação'}
            </Button>
          </div>
        </div>
      )}
    </form>
  )
}