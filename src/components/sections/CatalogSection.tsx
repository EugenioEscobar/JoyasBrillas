// ─────────────────────────────────────────────────────────────
//  CatalogSection — Galería de productos
//
//  TODO (backend): Reemplazar `mockProducts` con una llamada
//  real al API, por ejemplo:
//    const { data: products } = useQuery(['products'], fetchProducts)
//
//  La interfaz Product debe moverse a @/types cuando el backend
//  esté disponible, ya que los campos pueden cambiar.
// ─────────────────────────────────────────────────────────────

import { useState } from 'react'
import { useSiteConfig } from '@/hooks/useSiteConfig'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

// ── Tipo temporal de producto (mover a @/types al conectar backend) ──
interface Product {
  id: string
  name: string
  price: number
  categoryId: string
  imageUrl: string
}

// ── Mock data — reemplazar con fetch al backend ──────────────────────
const mockProducts: Product[] = [
  { id: 'p1', name: 'Anillo Plata 925 Flor',       price: 29990, categoryId: 'anillos',   imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80' },
  { id: 'p2', name: 'Aros Argolla Plana',           price: 19990, categoryId: 'aros',      imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80' },
  { id: 'p3', name: 'Collar Luna Plata',            price: 34990, categoryId: 'collares',  imageUrl: 'https://images.unsplash.com/photo-1599459183200-59c7687a0c70?w=500&q=80' },
  { id: 'p4', name: 'Pulsera Eslabones',            price: 24990, categoryId: 'pulseras',  imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80' },
  { id: 'p5', name: 'Dije Estrella Plata',          price: 15990, categoryId: 'colgantes', imageUrl: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=500&q=80' },
  { id: 'p6', name: 'Anillo Solitario Cristal',     price: 39990, categoryId: 'anillos',   imageUrl: 'https://images.unsplash.com/photo-1573408301185-9519f94815b6?w=500&q=80' },
  { id: 'p7', name: 'Collar Corazón Minimalista',   price: 27990, categoryId: 'collares',  imageUrl: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&q=80' },
  { id: 'p8', name: 'Aros Lágrima Elegante',        price: 22990, categoryId: 'aros',      imageUrl: 'https://images.unsplash.com/photo-1612820917025-a4c3f7e0a4f8?w=500&q=80' },
]

// ── Sub-componente: tarjeta de producto ─────────────────────────────
const ProductCard = ({ product, whatsappUrl }: { product: Product; whatsappUrl: string }) => (
  <article className="bg-white group transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
    <div className="overflow-hidden aspect-square">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
    </div>
    <div className="p-4">
      <span className="text-[10px] tracking-widest uppercase text-amber-700/60 capitalize">
        {product.categoryId}
      </span>
      <h3 className="font-display text-lg font-light text-stone-800 mt-0.5 leading-tight">
        {product.name}
      </h3>
      <p className="text-stone-500 text-sm mt-1 mb-3">
        ${product.price.toLocaleString('es-CL')}
      </p>
      <WhatsAppButton
        url={whatsappUrl}
        label="Consultar"
        variant="primary"
        className="w-full !py-3 !px-0"
      />
    </div>
  </article>
)

// ── Sección principal ────────────────────────────────────────────────
export const CatalogSection = () => {
  const { categories, productWhatsappUrl } = useSiteConfig()
  const [activeCategory, setActiveCategory] = useState<string>('todos')

  const allOption = { id: 'todos', label: 'Todos' }
  const filterOptions = [allOption, ...categories.map(({ id, label }) => ({ id, label }))]

  const filtered =
    activeCategory === 'todos'
      ? mockProducts
      : mockProducts.filter((p) => p.categoryId === activeCategory)

  return (
    <section id="catalogo" className="py-24 px-6 md:px-12 bg-ivory">
      <div className="max-w-7xl mx-auto">

        <SectionHeader eyebrow="Plata 925" title="Joyas Destacadas" className="mb-12" />

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterOptions.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveCategory(id)}
              className={`px-5 py-2 text-xs tracking-widest uppercase border transition-all duration-200 ${
                activeCategory === id
                  ? 'bg-charcoal text-champagne-200 border-charcoal'
                  : 'border-stone-300 text-stone-600 hover:border-stone-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              whatsappUrl={productWhatsappUrl(product.name)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-stone-400 py-16 font-display text-xl italic">
            Sin productos en esta categoría por ahora.
          </p>
        )}
      </div>
    </section>
  )
}
