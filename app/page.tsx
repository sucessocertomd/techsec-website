import { Hero } from '@/components/sections/hero'
import { SolutionsGrid } from '@/components/sections/solutions-grid'
import { Stats } from '@/components/sections/stats'
import { Testimonials } from '@/components/sections/testimonials'
import { CTASection } from '@/components/sections/cta-section'
import { FAQ } from '@/components/sections/faq'

export default function Home() {
  return (
    <>
      <Hero />
      <SolutionsGrid />
      <Stats />
      <Testimonials />
      <CTASection />
      <FAQ />
    </>
  )
}