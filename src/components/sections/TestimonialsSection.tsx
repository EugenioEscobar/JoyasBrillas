import { useSiteConfig } from '@/hooks/useSiteConfig'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { StarRating } from '@/components/ui/StarRating'
import type { Testimonial } from '@/types'

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <article className="bg-white p-8 relative">
    {/* Decorative quote */}
    <div className="font-display text-7xl text-amber-200/70 absolute top-3 left-5 leading-none select-none">
      "
    </div>
    <div className="mt-4">
      <StarRating rating={testimonial.rating} />
      <p className="text-stone-500 text-sm leading-relaxed mt-4 mb-6 font-light italic">
        {testimonial.text}
      </p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-champagne-200 flex items-center justify-center text-amber-800 font-semibold text-sm flex-shrink-0">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="text-stone-800 text-sm font-medium">{testimonial.name}</p>
          <p className="text-stone-400 text-xs">{testimonial.location}</p>
        </div>
      </div>
    </div>
  </article>
)

export const TestimonialsSection = () => {
  const { testimonials } = useSiteConfig()

  return (
    <section className="py-24 px-6 md:px-12 bg-amber-50/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="Lo que dicen" title="Testimonios" className="mb-16" />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
