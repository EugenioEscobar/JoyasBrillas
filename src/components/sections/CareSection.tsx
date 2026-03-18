import { useSiteConfig } from '@/hooks/useSiteConfig'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { CareGuide } from '@/types'

const CareCard = ({ guide }: { guide: CareGuide }) => (
  <div className="bg-white p-8 border-t-2 border-champagne-400">
    <div className="text-3xl mb-4" role="img" aria-label={guide.title}>
      {guide.icon}
    </div>
    <h3 className="font-display text-xl font-light text-stone-800 mb-3">{guide.title}</h3>
    <p className="text-stone-500 text-sm leading-relaxed font-light">{guide.description}</p>
  </div>
)

export const CareSection = () => {
  const { careGuides } = useSiteConfig()

  return (
    <section id="cuidados" className="py-24 px-6 md:px-12 bg-stone-50">
      <div className="max-w-5xl mx-auto">
        <SectionHeader eyebrow="Guía de cuidado" title="Cuida tu plata" className="mb-16" />
        <div className="grid md:grid-cols-3 gap-6">
          {careGuides.map((guide) => (
            <CareCard key={guide.title} guide={guide} />
          ))}
        </div>
      </div>
    </section>
  )
}
