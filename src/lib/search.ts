import { concepts } from "@/data/concepts";
import type { CategorySlug, Concept } from "@/types";

/** Quita tildes y pasa a minúsculas para comparar texto sin importar acentos. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function searchConcepts(query: string, category: CategorySlug | null): Concept[] {
  const q = normalize(query);
  return concepts.filter((concept) => {
    const matchesCategory = !category || concept.category === category;
    const matchesQuery = !q || normalize(concept.name).includes(q);
    return matchesCategory && matchesQuery;
  });
}
