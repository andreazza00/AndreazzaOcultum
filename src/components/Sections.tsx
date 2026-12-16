import { ABOUT, BRAND, CLIPS, FEES, NOTICE, ORACLES, PHOTOS, SOCIAL, TESTIMONIALS, WORKS, WORKS_NOTE } from "@/data/site";
import { brl } from "@/lib/format";
import { GENERAL_MESSAGE, serviceMessage, whatsappLink } from "@/lib/whatsapp";
import ClipCard from "./ClipCard";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./Icons";
import WhatsAppButton from "./WhatsAppButton";

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-mark" src="/brand/zz-hero.png" alt="Monograma ZZ dourado" width={295} height={420} />
        <p className="kicker">{BRAND.kicker}</p>
        <h1 className="hero-title">{BRAND.name}</h1>
        <p className="hero-headline">{BRAND.headline}</p>
        <div id="hero-actions" className="hero-actions">
          <WhatsAppButton message={GENERAL_MESSAGE} />
          <a className="btn btn-outline" href="#consultas">
            Ver valores
          </a>
        </div>
        <p className="hero-intro">{BRAND.intro}</p>
        <p className="hero-tagline">{BRAND.tagline}</p>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="container narrow">
        <SectionTitle eyebrow="Sobre" title={ABOUT.title} />
        {ABOUT.paragraphs.map((p) => (
          <p key={p} className="lead-text">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}

export function Consultations() {
  return (
    <section id="consultas" className="section section-alt">
      <div className="container">
        <SectionTitle
          eyebrow="Consultas"
          title="Oráculos"
          text="Toda consulta é feita com agendamento prévio, de forma presencial em Boa Vista (RR) ou online."
        />
        <div className="grid grid-cards">
          {ORACLES.map((o) => (
            <article key={o.id} className="card">
              <h3 className="card-title">{o.name}</h3>
              <p className="card-text">{o.description}</p>
              <div className="card-foot">
                <span className="price">{brl(o.price)}</span>
                <WhatsAppButton message={serviceMessage(o.name, "consulta")} variant="outline" small>
                  Agendar
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>

        <div className="fees">
          <h3 className="fees-title">Taxas</h3>
          <p className="fees-text">As taxas valem para todos os oráculos. Consulte as condições antes do atendimento.</p>
          <dl className="fees-list">
            {FEES.map((f) => (
              <div key={f.label} className="fees-row">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Works() {
  return (
    <section id="trabalhos" className="section">
      <div className="container">
        <SectionTitle eyebrow="Trabalhos" title="Trabalhos espirituais" text={WORKS_NOTE} />
        <div className="grid grid-cards">
          {WORKS.map((w) => (
            <article key={w.id} className="card">
              <h3 className="card-title">{w.name}</h3>
              <p className="card-text">{w.description}</p>
              {w.variants && (
                <ul className="chips" aria-label={`Modalidades de ${w.name}`}>
                  {w.variants.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              )}
              <div className="card-foot">
                <span className="price">{brl(w.price)}</span>
                <WhatsAppButton message={serviceMessage(w.name, "trabalho")} variant="outline" small>
                  Saber mais
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Rituals() {
  const clips = [...CLIPS].sort((a, b) => Number(a.sensitive) - Number(b.sensitive));
  return (
    <section id="rituais" className="section section-alt">
      <div className="container">
        <SectionTitle eyebrow="Rituais" title="Por dentro dos rituais" />
        <div className="photos">
          {PHOTOS.map((p) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={p.src} src={p.src} alt={p.alt} loading="lazy" width={1290} height={2000} />
          ))}
        </div>
        <div className="clips" role="list">
          {clips.map((c) => (
            <div key={c.id} role="listitem">
              <ClipCard clip={c} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section id="depoimentos" className="section">
      <div className="container">
        <SectionTitle eyebrow="Depoimentos" title="Relatos de quem foi atendido" />
        <div className="grid grid-cards">
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.id} className="card quote">
              <p>{t.text}</p>
              <footer>{t.signature}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" className="section contact">
      <div className="container narrow center">
        <SectionTitle eyebrow="Contato" title="Agende o seu atendimento" text={`${BRAND.location}, presencial e online.`} />
        <WhatsAppButton message={GENERAL_MESSAGE}>Falar pelo WhatsApp</WhatsAppButton>
        <ul className="socials">
          <li>
            <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {SOCIAL.instagram.label}
            </a>
          </li>
          <li>
            <a href={SOCIAL.tiktok.url} target="_blank" rel="noopener noreferrer">
              <TikTokIcon /> {SOCIAL.tiktok.label}
            </a>
          </li>
          <li>
            <a href={whatsappLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-brand">{BRAND.name}</p>
        <p className="footer-notice">{NOTICE}</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} {BRAND.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <header className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </header>
  );
}
