import { useSiteConfig } from '@/hooks/useSiteConfig'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

export const ContactCTASection = () => {
  const { contact, whatsappUrl } = useSiteConfig()

  return (
    <section id="contacto" className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1599459183200-59c7687a0c70?w=1600&q=80"
        alt="Joyas de fondo"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-charcoal/78" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center text-white">
        <p className="text-xs tracking-[0.3em] uppercase text-amber-300/70 mb-4">
          ¿Lista para brillar?
        </p>
        <h2 className="font-display text-5xl md:text-6xl font-light mb-4 leading-tight">
          ¿Te gustó alguna joya?
        </h2>
        <p className="text-white/60 font-light text-sm mb-10 leading-relaxed">
          Escríbenos directamente y te respondemos en minutos.
          <br />
          {contact.deliveryZone}.
        </p>

        <WhatsAppButton
          url={whatsappUrl}
          label="Consultar por WhatsApp"
          variant="primary"
          className="!px-10 !py-5 !text-sm"
        />

        <p className="text-white/30 text-xs mt-5 tracking-wider">
          +{contact.whatsapp.number}
        </p>
      </div>
    </section>
  )
}
