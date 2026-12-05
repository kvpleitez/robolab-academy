"use client";

import { useFavorites } from "@/hooks/useFavorites";

interface FavoriteButtonProps {
  slug: string;
  name: string;
  /** Si se pasan, el botón es controlado por el padre (ej. la lista de Explorar). */
  active?: boolean;
  onToggle?: (slug: string) => void;
  variant?: "icon" | "full";
}

function Star({ filled }: { filled: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />
    </svg>
  );
}

export default function FavoriteButton({ slug, name, active, onToggle, variant = "icon" }: FavoriteButtonProps) {
  const own = useFavorites();
  const controlled = onToggle !== undefined && active !== undefined;
  const isActive = controlled ? active : own.isFavorite(slug);
  const toggle = controlled ? () => onToggle(slug) : () => own.toggleFavorite(slug);

  const label = isActive ? `Quitar ${name} de favoritos` : `Guardar ${name} en favoritos`;

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-pressed={isActive}
        className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold transition-all ${
          isActive ? "bg-sun text-ink shadow-lg shadow-sun/40" : "bg-white text-ink ring-2 ring-sun hover:bg-sun/20"
        }`}
      >
        <Star filled={isActive} />
        {isActive ? "En favoritos" : "Guardar en favoritos"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isActive}
      aria-label={label}
      title={label}
      className={`grid h-10 w-10 place-items-center rounded-full transition-all ${
        isActive ? "bg-sun text-ink shadow-md shadow-sun/40" : "bg-mist text-ink/60 hover:bg-sun/25 hover:text-ink"
      }`}
    >
      <Star filled={isActive} />
    </button>
  );
}
