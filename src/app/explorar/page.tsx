import type { Metadata } from "next";
import ConceptExplorer from "@/components/ConceptExplorer";
import SectionTitle from "@/components/SectionTitle";
import { isCategorySlug } from "@/data/categories";

export const metadata: Metadata = {
  title: "Explorar",
  description: "Catálogo de conceptos de IA, robótica, electrónica y programación con buscador y filtros.",
};

export default async function ExplorarPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const initialCategory = isCategorySlug(categoria) ? categoria : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <SectionTitle
        eyebrow="Catálogo"
        title="Explora los conceptos"
        subtitle="Busca por nombre, filtra por categoría y guarda tus favoritos."
      />
      <ConceptExplorer initialCategory={initialCategory} />
    </div>
  );
}
