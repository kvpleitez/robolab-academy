"use client";

import { useEffect, useState } from "react";
import ConceptCard from "@/components/ConceptCard";
import Mascot from "@/components/Mascot";
import Spinner from "@/components/Spinner";
import { categories } from "@/data/categories";
import { useFavorites } from "@/hooks/useFavorites";
import type { CategorySlug, Concept, ConceptsResponse } from "@/types";

interface ConceptExplorerProps {
  initialCategory: CategorySlug | null;
}

export default function ConceptExplorer({ initialCategory }: ConceptExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategorySlug | null>(initialCategory);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  // Consume la API interna /api/concepts cada vez que cambian búsqueda o categoría
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (category) params.set("categoria", category);
        const res = await fetch(`/api/concepts?${params.toString()}`, { signal: controller.signal });
        if (!res.ok) throw new Error("La API respondió con un error.");
        const data: ConceptsResponse = await res.json();
        setConcepts(data.concepts);
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError("No pudimos cargar los conceptos. Revisa tu conexión e inténtalo de nuevo.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, category, retry]);

  const visible = onlyFavorites ? concepts.filter((c) => favorites.includes(c.slug)) : concepts;

  const clearFilters = () => {
    setQuery("");
    setCategory(null);
    setOnlyFavorites(false);
  };

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-bold transition-colors ${
      active ? "bg-gradient-to-r from-iris to-volt text-white shadow-md shadow-iris/25" : "bg-white text-ink ring-1 ring-iris/20 hover:bg-iris/10"
    }`;

  return (
    <div>
      <div className="mb-8 space-y-5 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-iris/10">
        <div>
          <label htmlFor="buscador" className="mb-2 block text-sm font-bold text-ink">
            Buscar un concepto
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg" aria-hidden="true">🔎</span>
            <input
              id="buscador"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej.: Arduino, robot, Python…"
              className="w-full rounded-2xl border-2 border-iris/20 bg-mist py-3 pl-12 pr-4 text-ink placeholder:text-ink/40 focus:border-iris focus:outline-none"
            />
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-bold text-ink">Filtrar por categoría</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setCategory(null)} aria-pressed={category === null} className={chip(category === null)}>
              Todas
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                aria-pressed={category === cat.slug}
                className={chip(category === cat.slug)}
              >
                <span aria-hidden="true">{cat.emoji} </span>
                {cat.name}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          onClick={() => setOnlyFavorites((v) => !v)}
          aria-pressed={onlyFavorites}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
            onlyFavorites ? "bg-sun text-ink" : "bg-white text-ink ring-1 ring-sun hover:bg-sun/20"
          }`}
        >
          ⭐ Solo mis favoritos ({favorites.length})
        </button>
      </div>

      <p className="mb-4 text-sm font-semibold text-ink/70" aria-live="polite">
        {loading ? "Buscando…" : error ? "" : `${visible.length} ${visible.length === 1 ? "concepto encontrado" : "conceptos encontrados"}`}
      </p>

      {loading && <Spinner label="Cargando conceptos…" />}

      {!loading && error && (
        <div role="alert" className="flex flex-col items-center rounded-3xl bg-white p-8 text-center ring-1 ring-red-200">
          <Mascot mood="oops" className="w-28" />
          <p className="mt-3 font-bold text-ink">{error}</p>
          <button
            type="button"
            onClick={() => setRetry((n) => n + 1)}
            className="mt-4 rounded-full bg-gradient-to-r from-iris to-volt px-6 py-2 font-bold text-white"
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && visible.length === 0 && (
        <div className="flex flex-col items-center rounded-3xl bg-white p-8 text-center ring-1 ring-iris/10">
          <Mascot mood="thinking" className="w-28" />
          <p className="mt-3 text-lg font-extrabold">No encontramos conceptos</p>
          <p className="text-ink/70">
            {onlyFavorites && favorites.length === 0
              ? "Aún no tienes favoritos. Toca la estrella de una tarjeta para guardarla."
              : "Prueba con otra palabra o cambia los filtros."}
          </p>
          <button type="button" onClick={clearFilters} className="mt-4 rounded-full bg-ink px-6 py-2 font-bold text-white">
            Limpiar filtros
          </button>
        </div>
      )}

      {!loading && !error && visible.length > 0 && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((concept) => (
            <li key={concept.slug}>
              <ConceptCard concept={concept} isFavorite={isFavorite(concept.slug)} onToggleFavorite={toggleFavorite} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
