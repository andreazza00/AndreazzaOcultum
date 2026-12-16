import type { Clip } from "@/data/site";

export default function ClipCard({ clip }: { clip: Clip }) {
  return (
    <figure className="clip">
      <video
        src={clip.src}
        poster={clip.poster}
        controls
        muted
        playsInline
        preload="none"
        aria-label="Vídeo de ritual"
      />
    </figure>
  );
}
