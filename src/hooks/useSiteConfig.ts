// ─────────────────────────────────────────────────────────────
//  useSiteConfig — hook centralizado
//  Provee acceso tipado a la configuración de la empresa y
//  helpers de WhatsApp. Cualquier componente que necesite
//  datos de la empresa debe usar este hook, nunca importar
//  siteConfig directamente.
// ─────────────────────────────────────────────────────────────

import { siteConfig, buildWhatsAppUrl } from '@/data/siteConfig'
import type { SiteConfig } from '@/types'

interface UseSiteConfigReturn extends SiteConfig {
  /** URL de WhatsApp con mensaje predeterminado */
  whatsappUrl: string
  /** Genera URL de WhatsApp para consultar por un producto específico */
  productWhatsappUrl: (productName: string) => string
}

export const useSiteConfig = (): UseSiteConfigReturn => {
  const { number, defaultMessage } = siteConfig.contact.whatsapp

  return {
    ...siteConfig,
    whatsappUrl: buildWhatsAppUrl(number, defaultMessage),
    productWhatsappUrl: (productName: string) =>
      buildWhatsAppUrl(number, defaultMessage, productName),
  }
}
