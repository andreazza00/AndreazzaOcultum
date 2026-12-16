"use client";

import { useRef, useState } from "react";
import type { Clip } from "@/data/site";

export default function ClipCard({ clip }: { clip: Clip }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [revealed, setRevealed] = useState(!clip.sensitive);

  function reveal() {
    setRevealed(true);
    // Reproduz só depois de o aviso ser aceito.
    requestAnimationFrame(() => videoRef.current?.play().catch(() => undefined));
  }

  return (
    <figure className="clip">
      <video
        ref={videoRef}
        className={revealed ? "" : "is-blurred"}
        src={clip.src}
        poster={clip.poster}
        controls={revealed}
        muted
        playsInline
        preload="none"
        aria-label="Vídeo de ritual"
      />
      {!revealed && (
        <div className="clip-warning">
          <p>Este vídeo mostra animais em ritual.</p>
          <button type="button" className="btn btn-outline btn-small" onClick={reveal}>
            Toque para ver
          </button>
        </div>
      )}
    </figure>
  );
}
