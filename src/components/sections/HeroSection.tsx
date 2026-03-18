import { useSiteConfig } from '@/hooks/useSiteConfig'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

export const HeroSection = () => {
  const { company, whatsappUrl } = useSiteConfig()

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background image */}
      <img
        src={company.heroImageUrl}
        alt="Joyería fina JoyasBrillas"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        loading="eager"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, rgba(42,36,32,0.58) 0%, rgba(42,36,32,0.2) 50%, rgba(212,184,150,0.12) 100%)',
        }}
      />

      {/* Decorative corners — desktop only */}
      {['top-24 left-8 border-t border-l', 'top-24 right-8 border-t border-r',
        'bottom-16 left-8 border-b border-l', 'bottom-16 right-8 border-b border-r'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-16 h-16 border-white/25 hidden md:block`} />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-amber-200/80 tracking-[0.3em] text-xs uppercase mb-6 animate-fade-up opacity-0 [animation-delay:150ms] [animation-fill-mode:forwards]">
          Plata 925 · Diseño exclusivo
        </p>

        <h1 className="font-display text-7xl md:text-9xl font-light text-white leading-none mb-4 animate-fade-up opacity-0 [animation-delay:300ms] [animation-fill-mode:forwards]">
          {company.name.replace('Brillas', '')}
          <span className="italic">Brillas</span>
        </h1>

        <p className="font-display text-xl md:text-2xl text-white/70 italic font-light mb-10 animate-fade-up opacity-0 [animation-delay:450ms] [animation-fill-mode:forwards]">
          {company.tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up opacity-0 [animation-delay:600ms] [animation-fill-mode:forwards]">
          <a
            href="#catalogo"
            className="inline-block bg-white/10 backdrop-blur-sm border border-white/50 text-white tracking-widest uppercase text-xs px-8 py-4 hover:bg-white hover:text-stone-800 transition-all duration-300"
          >
            Ver catálogo
          </a>
          <WhatsAppButton url={whatsappUrl} variant="primary" label="Consultar por WhatsApp" />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[10px] tracking-widest uppercase">Descubrir</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
