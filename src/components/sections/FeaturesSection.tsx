import { useSiteConfig } from '@/hooks/useSiteConfig'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { Feature } from '@/types'

const FeatureCard = ({ feature }: { feature: Feature }) => (
  <div className="text-center px-4">
    <div className="text-4xl mb-4" role="img" aria-label={feature.title}>{feature.icon}</div>
    <h3 className="font-display text-xl font-light text-amber-200 mb-2">{feature.title}</h3>
    <p className="text-stone-400 text-sm leading-relaxed font-light">{feature.description}</p>
  </div>
)

export const FeaturesSection = () => {
  const { features } = useSiteConfig()

  return (
    <section className="py-24 px-6 md:px-12 bg-charcoal text-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeader eyebrow="Nuestra promesa" title="Por qué elegirnos" light className="mb-16" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {features.map((f) => (
            <FeatureCard key={f.title} feature={f} />
          ))}
        </div>
      </div>
    </section>
  )
}
