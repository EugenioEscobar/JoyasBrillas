import { useSiteConfig } from '@/hooks/useSiteConfig'
import { SectionHeader } from '@/components/ui/SectionHeader'
import type { ProductCategory } from '@/types'

const CategoryCard = ({ category }: { category: ProductCategory }) => (
  <a
    href="#catalogo"
    className="group relative aspect-[3/4] overflow-hidden block cursor-pointer"
    aria-label={`Ver categoría ${category.label}`}
  >
    <img
      src={category.imageUrl}
      alt={category.label}
      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-stone-900/30 transition-opacity duration-300 group-hover:opacity-50" />
    <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 text-white">
      <span className="text-[10px] tracking-[0.2em] uppercase opacity-70 mb-1">Colección</span>
      <span className="font-display text-2xl font-light tracking-wide">{category.label}</span>
    </div>
  </a>
)

export const CategoriesSection = () => {
  const { categories } = useSiteConfig()

  return (
    <section id="categorias" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">

        <SectionHeader eyebrow="Explorar" title="Categorías" className="mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className={
                // El tercer elemento ocupa 2 columnas en móvil para balancear la cuadrícula
                idx === 2 ? 'col-span-2 md:col-span-1' : ''
              }
            >
              <CategoryCard category={cat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
