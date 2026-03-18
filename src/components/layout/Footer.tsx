import { useSiteConfig } from '@/hooks/useSiteConfig'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

export const Footer = () => {
  const { company, nav, contact, whatsappUrl } = useSiteConfig()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl font-light mb-3">
              {company.name.replace('Brillas', '')}
              <span className="font-semibold italic">Brillas</span>
            </h3>
            <p className="text-stone-400 text-sm font-light leading-relaxed max-w-xs mb-5">
              {company.shortDescription}
            </p>
            <WhatsAppButton url={whatsappUrl} variant="primary" label="Consultar por WhatsApp" />
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-[10px] tracking-[0.2em] uppercase text-stone-500 mb-5">
              Navegación
            </h4>
            <ul className="space-y-3">
              {nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-stone-400 text-sm font-light hover:text-amber-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] tracking-[0.2em] uppercase text-stone-500 mb-5">
              Contacto
            </h4>
            <ul className="space-y-3 text-stone-400 text-sm font-light">
              <li>📱 +{contact.whatsapp.number}</li>
              <li>📍 {contact.address}</li>
              <li>🚚 {contact.deliveryZone}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-600 text-xs">
          <p>© {currentYear} {company.name}. Todos los derechos reservados.</p>
          <p className="tracking-wider">Plata 925 · Diseño Exclusivo · {contact.city}</p>
        </div>
      </div>
    </footer>
  )
}
