import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Header from "@/components/Header";
import { About, Consultations, Contact, Footer, Hero, Rituals, Testimonials, Works } from "@/components/Sections";
import { TESTIMONIALS } from "@/data/site";

export default function Home() {
  const nav = [
    { href: "#sobre", label: "Sobre" },
    { href: "#consultas", label: "Consultas" },
    { href: "#trabalhos", label: "Trabalhos" },
    { href: "#rituais", label: "Rituais" },
    ...(TESTIMONIALS.length > 0 ? [{ href: "#depoimentos", label: "Depoimentos" }] : []),
    { href: "#contato", label: "Contato" },
  ];

  return (
    <>
      <Header items={nav} />
      <main>
        <Hero />
        <About />
        <Consultations />
        <Works />
        <Rituals />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
