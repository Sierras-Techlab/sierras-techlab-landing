export type ContactChannel = {
  label: string;
  kind: "email" | "whatsapp";
  href: string;
};

export type TeamMember = {
  name: string;
  role: "Co-founder & Full-stack Developer";
  linkedin: string;
};

const whatsappMessage =
  "Hola, quiero conversar sobre una solución digital para mi negocio.";

export const siteConfig = {
  name: "Sierras Techlab",
  email: "contacto@sierrastechlab.com",
  locale: "es_AR",
  primaryCta: "Contanos tu idea",
  secondaryCta: "Ver soluciones",
} as const;

export const navigation = [
  { label: "Soluciones", href: "#soluciones" },
  { label: "Caso real", href: "#caso-bastardos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
] as const;

export const teamMembers: readonly TeamMember[] = [
  {
    name: "Uriel Alessandro",
    role: "Co-founder & Full-stack Developer",
    linkedin: "https://www.linkedin.com/in/uriel-alessandro-8618b421a/",
  },
  {
    name: "Valentín Cáceres",
    role: "Co-founder & Full-stack Developer",
    linkedin: "https://www.linkedin.com/in/valentin-caceres15223/",
  },
] as const;

export const contactChannels: readonly ContactChannel[] = [
  {
    label: siteConfig.email,
    kind: "email",
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: "WhatsApp Uriel",
    kind: "whatsapp",
    href: `https://wa.me/5493541203098?text=${encodeURIComponent(whatsappMessage)}`,
  },
  {
    label: "WhatsApp Valentín",
    kind: "whatsapp",
    href: `https://wa.me/5493541234759?text=${encodeURIComponent(whatsappMessage)}`,
  },
] as const;

export const transformations = [
  {
    before: "WhatsApp, Excel y cuadernos",
    after: "Información centralizada",
  },
  {
    before: "Tareas repetitivas",
    after: "Procesos automatizados",
  },
  {
    before: "Poca visibilidad",
    after: "Métricas y control",
  },
  {
    before: "Herramientas dispersas",
    after: "Un sistema pensado para el negocio",
  },
] as const;
