export type MascotMood = "happy" | "thinking" | "celebrate" | "oops";

interface MascotProps {
  mood?: MascotMood;
  className?: string;
  floating?: boolean;
  title?: string;
}

/** Robi, la mascota de RoboLab Academy, dibujada 100% en SVG. */
export default function Mascot({
  mood = "happy",
  className = "w-48",
  floating = false,
  title = "Robi, la mascota robot de RoboLab Academy",
}: MascotProps) {
  return (
    <svg
      viewBox="0 0 200 230"
      role="img"
      aria-label={title}
      className={`${className} ${floating ? "animate-float" : ""}`}
    >
      <defs>
        <linearGradient id="robi-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9ddff" />
        </linearGradient>
        <linearGradient id="robi-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6555d9" />
          <stop offset="1" stopColor="#398fea" />
        </linearGradient>
        <radialGradient id="robi-glow">
          <stop offset="0" stopColor="#23c7cf" stopOpacity="0.9" />
          <stop offset="1" stopColor="#23c7cf" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* sombra */}
      <ellipse cx="100" cy="218" rx="46" ry="7" fill="#28205f" opacity="0.18" />

      {/* antena */}
      <line x1="100" y1="22" x2="100" y2="42" stroke="#6555d9" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="16" r="16" fill="url(#robi-glow)" className="animate-glow" />
      <circle cx="100" cy="16" r="8" fill="#23c7cf" />
      <circle cx="97" cy="13" r="2.5" fill="#fff" opacity="0.8" />

      {/* brazos */}
      <g>
        <ellipse cx="30" cy={mood === "celebrate" ? 120 : 150} rx="14" ry="22" fill="url(#robi-accent)" transform={mood === "celebrate" ? "rotate(25 30 120)" : "rotate(12 30 150)"} />
        <ellipse cx="170" cy={mood === "celebrate" ? 120 : 150} rx="14" ry="22" fill="url(#robi-accent)" transform={mood === "celebrate" ? "rotate(-25 170 120)" : "rotate(-12 170 150)"} />
      </g>

      {/* cuerpo */}
      <rect x="55" y="128" width="90" height="72" rx="36" fill="url(#robi-body)" stroke="#bfc6ff" strokeWidth="2" />
      <circle cx="100" cy="164" r="13" fill="#28205f" />
      <circle cx="100" cy="164" r="7" fill="#23c7cf" className="animate-glow" />

      {/* pies */}
      <ellipse cx="78" cy="203" rx="20" ry="11" fill="url(#robi-accent)" />
      <ellipse cx="122" cy="203" rx="20" ry="11" fill="url(#robi-accent)" />

      {/* cabeza */}
      <rect x="28" y="40" width="144" height="102" rx="51" fill="url(#robi-body)" stroke="#bfc6ff" strokeWidth="2" />
      <rect x="18" y="74" width="14" height="32" rx="7" fill="url(#robi-accent)" />
      <rect x="168" y="74" width="14" height="32" rx="7" fill="url(#robi-accent)" />

      {/* pantalla */}
      <rect x="44" y="56" width="112" height="70" rx="35" fill="#28205f" />
      <rect x="50" y="60" width="100" height="14" rx="7" fill="#fff" opacity="0.08" />

      {/* ojos */}
      {mood === "celebrate" ? (
        <g stroke="#23c7cf" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M66 94 Q76 80 86 94" />
          <path d="M114 94 Q124 80 134 94" />
        </g>
      ) : mood === "thinking" ? (
        <g fill="#23c7cf">
          <ellipse cx="76" cy="92" rx="9" ry="12" className="animate-blink" />
          <ellipse cx="124" cy="94" rx="7" ry="8" className="animate-blink" />
          <circle cx="79" cy="87" r="3" fill="#fff" />
        </g>
      ) : (
        <g fill="#23c7cf">
          <ellipse cx="76" cy="92" rx="9" ry="12" className="animate-blink" />
          <ellipse cx="124" cy="92" rx="9" ry="12" className="animate-blink" />
          <circle cx="79" cy="87" r="3" fill="#fff" />
          <circle cx="127" cy="87" r="3" fill="#fff" />
        </g>
      )}

      {/* boca */}
      {mood === "happy" && (
        <path d="M86 108 Q100 120 114 108" stroke="#23c7cf" strokeWidth="5" strokeLinecap="round" fill="none" />
      )}
      {mood === "thinking" && (
        <path d="M90 112 L110 112" stroke="#23c7cf" strokeWidth="5" strokeLinecap="round" />
      )}
      {mood === "celebrate" && (
        <path d="M84 104 Q100 126 116 104 Z" fill="#23c7cf" />
      )}
      {mood === "oops" && (
        <path d="M88 116 Q100 104 112 116" stroke="#23c7cf" strokeWidth="5" strokeLinecap="round" fill="none" />
      )}

      {/* mejillas */}
      <circle cx="58" cy="108" r="6" fill="#f5a641" opacity="0.55" />
      <circle cx="142" cy="108" r="6" fill="#f5a641" opacity="0.55" />
    </svg>
  );
}
