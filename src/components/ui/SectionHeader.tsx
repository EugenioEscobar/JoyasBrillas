// ─────────────────────────────────────────────
//  SectionHeader — cabecera reutilizable de sección
// ─────────────────────────────────────────────

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  titleItalic?: string
  light?: boolean
  className?: string
}

export const SectionHeader = ({
  eyebrow,
  title,
  titleItalic,
  light = false,
  className = '',
}: SectionHeaderProps) => (
  <div className={`text-center ${className}`}>
    {eyebrow && (
      <p className={`text-xs tracking-[0.3em] uppercase mb-3 ${light ? 'text-amber-300/60' : 'text-amber-700/70'}`}>
        {eyebrow}
      </p>
    )}
    <h2 className={`font-display text-5xl md:text-6xl font-light leading-tight ${light ? 'text-white' : 'text-stone-800'}`}>
      {title}
      {titleItalic && <span className="italic"> {titleItalic}</span>}
    </h2>
    <div
      className="w-14 h-px mx-auto mt-5"
      style={{
        background: light
          ? 'linear-gradient(90deg,transparent,#fbbf24,transparent)'
          : 'linear-gradient(90deg,transparent,#b8956a,transparent)',
      }}
    />
  </div>
)
