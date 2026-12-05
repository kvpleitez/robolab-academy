import Link from "next/link";
import { getCategory } from "@/data/categories";
import type { Concept } from "@/types";
import FavoriteButton from "./FavoriteButton";

interface ConceptCardProps {
  concept: Concept;
  /** Si se define onToggleFavorite, se muestra el botón de favoritos controlado por el padre. */
  isFavorite?: boolean;
  onToggleFavorite?: (slug: string) => void;
}

export default function ConceptCard({ concept, isFavorite, onToggleFavorite }: ConceptCardProps) {
  const category = getCategory(concept.category);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-iris/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-iris/15">
      <div className={`h-2 bg-gradient-to-r ${category.gradient}`} />
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <span className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${category.gradient} px-3 py-1 text-xs font-bold text-white`}>
            <span aria-hidden="true">{category.emoji}</span>
            {category.name}
          </span>
          {onToggleFavorite !== undefined && isFavorite !== undefined && (
            <FavoriteButton slug={concept.slug} name={concept.name} active={isFavorite} onToggle={onToggleFavorite} />
          )}
        </div>
        <h3 className="mb-2 text-xl font-extrabold text-ink">{concept.name}</h3>
        <p className="mb-5 flex-1 text-ink/70">{concept.summary}</p>
        <Link
          href={`/conceptos/${concept.slug}`}
          className="inline-flex items-center gap-2 self-start font-bold text-iris transition-colors hover:text-volt"
        >
          Ver detalle
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          <span className="sr-only">de {concept.name}</span>
        </Link>
      </div>
    </article>
  );
}
