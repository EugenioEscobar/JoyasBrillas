# JoyasBrillas 💎

Sitio web de joyería — **Vite + React 18 + TypeScript + Tailwind CSS**

---

## 🚀 Inicio rápido

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

---

## 📁 Estructura del proyecto

```
src/
├── data/
│   └── siteConfig.ts        ⭐ ARCHIVO CENTRALIZADO — edita aquí la info de la empresa
│
├── types/
│   └── index.ts             Interfaces TypeScript de toda la app
│
├── hooks/
│   ├── useSiteConfig.ts     Hook para consumir siteConfig en cualquier componente
│   └── useScrollReveal.ts   Hook para animaciones de entrada al hacer scroll
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       Navegación fija con scroll effect + menú móvil
│   │   └── Footer.tsx       Pie de página con links y contacto
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx        Sección principal con imagen y CTAs
│   │   ├── CategoriesSection.tsx  Grilla visual de categorías
│   │   ├── CatalogSection.tsx     Galería de productos con filtros ← TODO: conectar backend
│   │   ├── FeaturesSection.tsx    "Por qué elegirnos"
│   │   ├── TestimonialsSection.tsx Testimonios de clientes
│   │   ├── AboutSection.tsx       Historia de la empresa
│   │   ├── CareSection.tsx        Guía de cuidados de la plata
│   │   └── ContactCTASection.tsx  CTA final con WhatsApp
│   │
│   └── ui/
│       ├── WhatsAppButton.tsx   Botón WA reutilizable (3 variantes)
│       ├── SectionHeader.tsx    Cabecera de sección reutilizable
│       ├── StarRating.tsx       Estrellas de calificación
│       └── FloatingWhatsApp.tsx Botón flotante de WhatsApp
│
├── App.tsx    Composición de todas las secciones
├── main.tsx   Entry point de React
└── index.css  Estilos globales + Tailwind directives
```

---

## ✏️ Cómo personalizar

### Cambiar información de la empresa

Todo está en **`src/data/siteConfig.ts`**. Es el único archivo que necesitas editar para:

- Nombre, slogan y descripción de la empresa
- Número de WhatsApp y mensaje predeterminado
- Categorías de productos (id, nombre, imagen)
- Íconos y textos de "Por qué elegirnos"
- Testimonios
- Links del menú
- Guías de cuidado de la plata

```ts
// Ejemplo: cambiar el número de WhatsApp
contact: {
  whatsapp: {
    number: '56912345678',  // ← tu número real aquí
    defaultMessage: 'Hola, quiero consultar por sus joyas',
  },
  ...
}
```

---

## 🔌 Conectar el backend (próximo paso)

El catálogo de productos está preparado para reemplazar el mock data por una API real.

**Archivo:** `src/components/sections/CatalogSection.tsx`

Busca el comentario `// TODO (backend)` y reemplaza `mockProducts` con tu hook de fetch:

```ts
// Antes (mock):
const filtered = mockProducts.filter(...)

// Después (con React Query, por ejemplo):
const { data: products = [] } = useQuery(['products', activeCategory], () =>
  fetchProducts(activeCategory)
)
```

La interfaz `Product` del archivo también debe moverse a `src/types/index.ts` cuando el schema del backend esté definido.

---

## 🛠 Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run preview` | Preview del build |
| `npm run lint` | Linter TypeScript/ESLint |

---

## 🎨 Paleta de colores

| Variable Tailwind | Hex | Uso |
|---|---|---|
| `champagne-400` | `#d4b896` | Acento principal |
| `champagne-600` | `#b8956a` | Acento oscuro / hover |
| `charcoal` | `#2a2420` | Fondo oscuro / texto |
| `ivory` | `#faf8f5` | Fondo claro |

---

## 📦 Dependencias principales

- **React 18** + **TypeScript 5**
- **Vite 5** — build tool
- **Tailwind CSS 3** — utilidades CSS
- **Cormorant Garamond** + **Jost** — tipografías (Google Fonts)
