import { NextRequest, NextResponse } from "next/server";
import { isCategorySlug } from "@/data/categories";
import { searchConcepts } from "@/lib/search";
import type { ConceptsResponse } from "@/types";

/**
 * GET /api/concepts
 *   ?q=texto         -> busca por nombre (sin distinguir tildes ni mayúsculas)
 *   &categoria=slug  -> filtra por categoría
 */
export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const query = (params.get("q") ?? "").slice(0, 80);
  const categoryParam = params.get("categoria");

  if (categoryParam && !isCategorySlug(categoryParam)) {
    return NextResponse.json(
      { error: `La categoría «${categoryParam}» no existe.` },
      { status: 400 },
    );
  }

  const category = isCategorySlug(categoryParam) ? categoryParam : null;
  const results = searchConcepts(query, category);

  const body: ConceptsResponse = {
    total: results.length,
    query,
    category,
    concepts: results,
  };

  return NextResponse.json(body);
}
