// ─────────────────────────────────────────────────────────────
//  App.tsx — Composición principal de la página
//
//  Orden de secciones:
//  Navbar → Hero → Categories → Catalog → Features →
//  Testimonials → About → Care → ContactCTA → Footer
//  + FloatingWhatsApp (fixed)
// ─────────────────────────────────────────────────────────────

import { Navbar }             from '@/components/layout/Navbar'
import { Footer }             from '@/components/layout/Footer'
import { HeroSection }        from '@/components/sections/HeroSection'
import { CategoriesSection }  from '@/components/sections/CategoriesSection'
import { CatalogSection }     from '@/components/sections/CatalogSection'
import { FeaturesSection }    from '@/components/sections/FeaturesSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { AboutSection }       from '@/components/sections/AboutSection'
import { CareSection }        from '@/components/sections/CareSection'
import { ContactCTASection }  from '@/components/sections/ContactCTASection'
import { FloatingWhatsApp }   from '@/components/ui/FloatingWhatsApp'

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <CategoriesSection />
        <CatalogSection />
        <FeaturesSection />
        <TestimonialsSection />
        <AboutSection />
        <CareSection />
        <ContactCTASection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
