import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { BRAND } from "@/data/site";

export const metadata: Metadata = {
  title: `${BRAND.name} | Oráculos, magias e rituais`,
  description: `${BRAND.name}: oráculos, trabalhos espirituais e rituais, com atendimento sigiloso em Boa Vista (RR) e online. Agendamento pelo WhatsApp.`,
  openGraph: {
    title: `${BRAND.name} | Oráculos, magias e rituais`,
    description: BRAND.tagline,
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
