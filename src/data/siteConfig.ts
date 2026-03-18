// ═══════════════════════════════════════════════════════════════
//  ARCHIVO CENTRALIZADO DE CONFIGURACIÓN — JoyasBrillas
//  ──────────────────────────────────────────────────────────────
//  Este es el ÚNICO lugar donde debes editar la información
//  principal de la empresa. Todos los componentes consumen
//  este archivo a través del hook useSiteConfig().
//
//  ⚠️  Cuando conectes el backend, los productos (joyas) irán
//      en sus propios endpoints. Este archivo conserva solo
//      la información estática/institucional de la empresa.
// ═══════════════════════════════════════════════════════════════

import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {

  // ─── INFORMACIÓN DE LA EMPRESA ───────────────────────────────
  company: {
    name: 'JoyasBrillas',
    tagline: 'Diseños que brillan contigo',
    description:
      'JoyasBrillas nace hace más de 5 años con una misión clara: ofrecer joyas de ' +
      'plata 925 con diseños exclusivos y elegantes, accesibles para todas las mujeres ' +
      'de Santiago. Cada pieza es seleccionada con cuidado, priorizando la calidad del ' +
      'material y la belleza del diseño.',
    shortDescription:
      'Joyas de plata 925 con diseños exclusivos y elegantes para mujeres que quieren brillar.',
    foundedYear: 2019,
    heroImageUrl:
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1800&q=85',
  },

  // ─── CONTACTO ────────────────────────────────────────────────
  contact: {
    whatsapp: {
      number: '56972104670',                          // ← Reemplaza con tu número real
      defaultMessage: 'Hola, quiero consultar por sus joyas de JoyasBrillas',
    },
    address: 'Santiago',
    city: 'Santiago',
    region: 'Región Metropolitana',
    deliveryZone: 'Envíos en toda la Región Metropolitana',
  },

  // ─── MENÚ DE NAVEGACIÓN ──────────────────────────────────────
  nav: [
    { label: 'Inicio',    href: '#inicio'    },
    { label: 'Joyas',     href: '#catalogo'  },
    { label: 'Nosotros',  href: '#nosotros'  },
    { label: 'Cuidados',  href: '#cuidados'  },
    { label: 'Contacto',  href: '#contacto'  },
  ],

  // ─── CATEGORÍAS DE PRODUCTOS ─────────────────────────────────
  //  Solo los metadatos de categoría (id, nombre, imagen).
  //  Los productos en sí vendrán del backend.
  categories: [
    {
      id: 'anillos',
      label: 'Anillos',
      imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80',
    },
    {
      id: 'aros',
      label: 'Aros',
      imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
    },
    {
      id: 'collares',
      label: 'Collares',
      imageUrl: 'https://images.unsplash.com/photo-1599459183200-59c7687a0c70?w=600&q=80',
    },
    {
      id: 'pulseras',
      label: 'Pulseras',
      imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80',
    },
    {
      id: 'colgantes',
      label: 'Colgantes',
      imageUrl: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80',
    },
  ],

  // ─── POR QUÉ ELEGIRNOS ───────────────────────────────────────
  features: [
    {
      icon: '💎',
      title: 'Plata 925 Certificada',
      description: 'Certificada y garantizada en cada pieza que ofrecemos.',
    },
    {
      icon: '✨',
      title: 'Diseños Exclusivos',
      description: 'Piezas únicas que no encontrarás en otro lugar.',
    },
    {
      icon: '🛡',
      title: 'Con Garantía',
      description: 'Respaldamos la calidad de todas nuestras joyas.',
    },
    {
      icon: '🚚',
      title: 'Envíos en Santiago',
      description: 'Despacho rápido dentro de la Región Metropolitana.',
    },
  ],

  // ─── TESTIMONIOS ─────────────────────────────────────────────
  testimonials: [
    {
      id: 'testimonial-1',
      name: 'Camila R.',
      location: 'Santiago',
      rating: 5,
      text: 'Compré un anillo para mi mamá y quedó encantada. La calidad de la plata es excelente y el diseño es precioso. Sin duda volvería a comprar.',
    },
    {
      id: 'testimonial-2',
      name: 'Valentina M.',
      location: 'Providencia',
      rating: 5,
      text: 'El collar que pedí llegó súper rápido y en un packaging muy lindo. Se nota que cuidan cada detalle. Lo recomiendo mucho.',
    },
    {
      id: 'testimonial-3',
      name: 'Daniela P.',
      location: 'Las Condes',
      rating: 5,
      text: 'Los aros son exactamente como en las fotos. La atención por WhatsApp es muy rápida y amable. Primera compra de muchas.',
    },
  ],

  // ─── GUÍA DE CUIDADOS DE LA PLATA ───────────────────────────
  careGuides: [
    {
      icon: '🧼',
      title: 'Cómo limpiar',
      description:
        'Usa un paño suave y seco después de cada uso. Para limpieza profunda, agua tibia ' +
        'con jabón neutro y seca bien con paño limpio.',
    },
    {
      icon: '📦',
      title: 'Cómo guardar',
      description:
        'Guarda cada joya por separado en su bolsita o estuche. Evita guardarlas juntas ' +
        'para prevenir rayones. Un lugar seco y fresco es ideal.',
    },
    {
      icon: '🚫',
      title: 'Evitar químicos',
      description:
        'Retira tus joyas antes de ducharte, nadar o aplicar perfume y cremas. Los ' +
        'químicos del cloro y cosméticos pueden oxidar la plata.',
    },
  ],
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────

/** Construye la URL de WhatsApp con mensaje predeterminado */
export const buildWhatsAppUrl = (
  number: string,
  message: string,
  productName?: string,
): string => {
  const finalMessage = productName
    ? `Hola, quiero consultar por esta joya:\n\n${productName}`
    : message
  return `https://wa.me/${number}?text=${encodeURIComponent(finalMessage)}`
}
