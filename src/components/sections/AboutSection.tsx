import { useSiteConfig } from '@/hooks/useSiteConfig'

export const AboutSection = () => {
  const { company, contact, whatsappUrl } = useSiteConfig()
  const yearsActive = new Date().getFullYear() - company.foundedYear

  return (
    <section id="nosotros" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-amber-700/70 mb-4">
            Nuestra historia
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-stone-800 leading-tight mb-5">
            Joyas que <span className="italic">cuentan</span>
            <br />una historia
          </h2>
          <div className="w-12 h-px bg-amber-400/60 mb-6" />

          <p className="text-stone-500 leading-relaxed font-light text-sm mb-4">
            {company.description}
          </p>

          {/* Stats row */}
          <div className="flex gap-8 my-8">
            <div>
              <p className="font-display text-4xl font-light text-stone-800">+{yearsActive}</p>
              <p className="text-xs tracking-widest uppercase text-stone-400 mt-1">Años de experiencia</p>
            </div>
            <div className="w-px bg-stone-200" />
            <div>
              <p className="font-display text-4xl font-light text-stone-800">925</p>
              <p className="text-xs tracking-widest uppercase text-stone-400 mt-1">Plata certificada</p>
            </div>
            <div className="w-px bg-stone-200" />
            <div>
              <p className="font-display text-4xl font-light text-stone-800">100%</p>
              <p className="text-xs tracking-widest uppercase text-stone-400 mt-1">Garantía en joyas</p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase border-b border-stone-800 pb-1 hover:text-amber-700 hover:border-amber-700 transition-colors"
          >
            Contáctanos en {contact.city} →
          </a>
        </div>

        {/* Images mosaic */}
        <div className="grid grid-cols-2 gap-3">
          <img
            src="https://images.unsplash.com/photo-1573408301185-9519f94815b6?w=400&q=80"
            alt="Joya JoyasBrillas"
            className="w-full aspect-[3/4] object-cover"
            loading="lazy"
          />
          <img
            src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80"
            alt="Anillo JoyasBrillas"
            className="w-full aspect-[3/4] object-cover mt-8"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
