import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sierrastechlab.com",
  ),
  title: "Desarrollo de software en Córdoba | Sierras Techlab",
  description:
    "Sistemas de gestión, automatizaciones, sitios web e integraciones a medida para PyMEs y emprendimientos.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Sierras Techlab — Soluciones digitales a medida",
    description:
      "Transformamos procesos manuales en operaciones digitales simples, conectadas y eficientes.",
    url: "/",
    siteName: "Sierras Techlab",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sierras Techlab — Soluciones digitales a medida",
    description:
      "Transformamos procesos manuales en operaciones digitales simples, conectadas y eficientes.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
