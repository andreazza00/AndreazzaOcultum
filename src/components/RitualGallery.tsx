"use client";

import { useRef, useState } from "react";
import { GALLERY_ITEMS } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const TOTAL = GALLERY_ITEMS.length;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function RitualGallery() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  const item = GALLERY_ITEMS[idx];

  function select(i: number) {
    if (i === idx) return;
    setIdx(i);
    setPlaying(false);
    const btn = thumbRefs.current[i];
    if (btn) {
      btn.scrollIntoView({
        inline: "center",
        block: "nearest",
        behavior: prefersReducedMotion() ? "instant" : "smooth",
      });
    }
  }

  function handlePlay() {
    setPlaying(true);
    requestAnimationFrame(() =>
      videoRef.current?.play().catch(() => undefined)
    );
  }

  const ctaMessage = `Olá, Styverson! Vi o item "${item.label}" no site e gostaria de saber mais.`;

  return (
    <div className="rg">
      {/* Coluna esquerda: destaque + CTA */}
      <div className="rg-left">
        <div className="rg-feature">
          <div className="rg-feature-media">
            {item.type === "photo" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="rg-feature-img"
                src={item.src}
                alt={item.alt}
                decoding="async"
              />
            ) : playing ? (
              <video
                ref={videoRef}
                className="rg-feature-video"
                src={item.src}
                poster={item.poster}
                controls
                muted
                playsInline
                preload="none"
                autoPlay
              />
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="rg-feature-img"
                  src={item.poster ?? ""}
                  alt={item.alt}
                  decoding="async"
                />
                <button
                  type="button"
                  className="rg-play-btn"
                  aria-label="Reproduzir vídeo"
                  onClick={handlePlay}
                >
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <circle cx="24" cy="24" r="24" fill="rgba(0,0,0,0.55)" />
                    <polygon points="19,15 36,24 19,33" fill="white" />
                  </svg>
                </button>
              </>
            )}
            <p className="rg-feature-caption" aria-hidden="true">
              {item.label}
            </p>
          </div>
        </div>

        <div className="rg-cta">
          <a
            className="btn btn-solid"
            href={whatsappLink(ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={20} />
            <span>Quero um trabalho assim</span>
          </a>
        </div>
      </div>

      {/* Coluna direita: faixa de miniaturas + contador */}
      <div className="rg-right">
        <div className="rg-strip-wrap" aria-label="Itens da galeria">
          <div className="rg-strip" role="list">
            {GALLERY_ITEMS.map((it, i) => (
              <div key={it.id} role="listitem">
                <button
                  ref={(el) => {
                    thumbRefs.current[i] = el;
                  }}
                  type="button"
                  className={`rg-thumb${i === idx ? " rg-thumb--active" : ""}`}
                  aria-label={`Ver ${it.label} ${i + 1} de ${TOTAL}`}
                  aria-current={i === idx ? "true" : undefined}
                  onClick={() => select(i)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="rg-thumb-img"
                    src={it.type === "video" ? (it.poster ?? "") : it.src}
                    alt=""
                    width={104}
                    height={150}
                    loading="lazy"
                    decoding="async"
                  />
                  {it.type === "video" && (
                    <span className="rg-thumb-play" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                        <circle cx="11" cy="11" r="11" fill="rgba(0,0,0,0.6)" />
                        <polygon points="9,7 17,11 9,15" fill="white" />
                      </svg>
                    </span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        <p className="rg-counter" aria-live="polite">
          {idx + 1} de {TOTAL} · deslize para ver mais
        </p>
      </div>
    </div>
  );
}
