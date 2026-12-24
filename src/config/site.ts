/** Single source of truth: identity, SEO and contact. */
export const SITE = {
  info: {
    name: "Business Concept",
    description:
      "Bienvenido a Business Concept nuestra tienda en línea de productos tecnológicos y de oficina para tu empresa o negocio"
  },

  seo: {
    url: "https://business-concept.vercel.app",
    lang: "es",
    locale: "es_CO",
    country: "Colombia",
    image: "/logo.png",
    twitter: "@iangeldm",
    keywords: [
      "business concept",
      "productos",
      "tecnología",
      "oficina",
      "empresa",
      "negocio"
    ]
  },

  contact: {
    email: "iangelmanuel02@gmail.com",
    phone: "+573164338233"
  }
} as const
