"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./Icons";
import { GENERAL_MESSAGE, whatsappLink } from "@/lib/whatsapp";

/** Some quando o botão principal do topo ou a seção de contato já estão na tela. */
export default function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const targets = ["hero-actions", "contato"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <a
      className={`float-wa${hidden ? " is-hidden" : ""}`}
      href={whatsappLink(GENERAL_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : 0}
    >
      <WhatsAppIcon size={24} />
      <span className="float-wa-label">Agendar pelo WhatsApp</span>
    </a>
  );
}
