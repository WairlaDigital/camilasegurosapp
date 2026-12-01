// Site-wide content from the Figma header and footer.
// Links marked TODO are pending real URLs (see PENDIENTES.md).

const address = ["Ca. Francisco La Rosa 138", "Stgo. de Surco, Lima - Perú"] as const;

// Legal pages live on the main site (camilaseguros.pe), not in this app.
const legalPage = "https://camilaseguros.pe/terminos-privacidad-y-devoluciones/";

export const legal = {
  complaintsBook: "https://camilaseguros.pe/libro-de-reclamaciones/",
  terms: `${legalPage}#terminos`,
  privacy: `${legalPage}#privacidad`,
  refunds: `${legalPage}#devoluciones`,
} as const;

export const site = {
  name: "Camila Seguros",
  legalName: "Corporación Camilla S.A.C.",
  ruc: "20601241341",
  whatsapp: { label: "908 855 202", href: "https://wa.me/51908855202" },
  email: "soporte@seguroscamila.pe",
  address: {
    lines: address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(", "))}`,
  },
  complaintsBook: legal.complaintsBook,
} as const;

export const mainNav = [
  { label: "Principal", href: "/" },
  { label: "Seguros", href: "#" }, // TODO: dropdown content not defined in Figma
  { label: "Beneficios", href: "#" }, // TODO
  { label: "Testimonios", href: "#" }, // TODO
  { label: "Blog", href: "#" }, // TODO
] as const;

export const contactHref = "#"; // TODO

export const footerNav = {
  sitemap: [
    { label: "Principal", href: "/" },
    { label: "Blog", href: "#" }, // TODO
    { label: "Contáctenos", href: "#" }, // TODO
  ],
  insurance: [
    { label: "SOAT", href: "/" },
    { label: "Seguro Vehicular", href: "#" }, // TODO
    { label: "Seguro Vida Ley", href: "#" }, // TODO
    { label: "Seguro SCTR", href: "#" }, // TODO
  ],
  support: [
    { label: "Términos y Condiciones", href: legal.terms },
    { label: "Política de Privacidad", href: legal.privacy },
    { label: "Anulaciones y Devoluciones", href: legal.refunds },
  ],
} as const;
