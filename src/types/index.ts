// ─────────────────────────────────────────────
//  TYPES — JoyasBrillas
//  Centraliza todas las interfaces de datos de
//  la app. Los tipos de producto se agregarán
//  cuando se conecte el backend.
// ─────────────────────────────────────────────

/** Información principal de la empresa */
export interface CompanyInfo {
  name: string
  tagline: string
  description: string
  shortDescription: string
  foundedYear: number
  /** URL de imagen para el hero */
  heroImageUrl: string
}

/** Datos de contacto */
export interface ContactInfo {
  whatsapp: {
    /** Número en formato internacional sin '+' ni espacios, ej: 56912345678 */
    number: string
    /** Mensaje predeterminado al abrir WhatsApp */
    defaultMessage: string
  }
  address: string
  city: string
  region: string
  deliveryZone: string
}

/** Enlace del menú de navegación */
export interface NavLink {
  label: string
  /** Ancla de sección, ej: '#catalogo' */
  href: string
}

/** Categoría de productos */
export interface ProductCategory {
  id: string
  label: string
  imageUrl: string
}

/** Razón/beneficio de "Por qué elegirnos" */
export interface Feature {
  icon: string
  title: string
  description: string
}

/** Testimonio de cliente */
export interface Testimonial {
  id: string
  name: string
  location: string
  text: string
  rating: number
}

/** Guía de cuidado de la plata */
export interface CareGuide {
  icon: string
  title: string
  description: string
}

/** Estructura completa del archivo de configuración */
export interface SiteConfig {
  company: CompanyInfo
  contact: ContactInfo
  nav: NavLink[]
  categories: ProductCategory[]
  features: Feature[]
  testimonials: Testimonial[]
  careGuides: CareGuide[]
}
