import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConceptCard from "@/components/ConceptCard";
import FavoriteButton from "@/components/FavoriteButton";
import FlowDiagram from "@/components/FlowDiagram";
import Mascot from "@/components/Mascot";
import { getCategory } from "@/data/categories";
import { concepts, getConcept, getRelated } from "@/data/concepts";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return concepts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = getConcept(slug);
  if (!concept) return { title: "Concepto no encontrado" };
  return {
    title: concept.name,
    description: concept.summary,
    openGraph: { title: `${concept.name} · RoboLab Academy`, description: concept.summary },
  };
}

function InfoBlock({ emoji, title, children }: { emoji: string; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-iris/10 bg-white p-6 shadow-sm">
      <h2 className="mb-3 flex items-center gap-2 text-xl font-extrabold text-ink">
        <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl bg-iris/10">{emoji}</span>
        {title}
      </h2>
      <div className="text-ink/80">{children}</div>
    </section>
  );
}

export default async function ConceptPage({ params }: PageProps) {
  const { slug } = await params;
  const concept = getConcept(slug);
  if (!concept) notFound();

  const category = getCategory(concept.category);
  const related = getRelated(concept);

  return (
    <article>
      <header className={`relative overflow-hidden bg-gradient-to-br ${category.gradient} text-white`}>
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 py-12 md:grid-cols-[1fr_auto]">
          <div>
            <nav aria-label="Ruta de navegación" className="mb-4 text-sm font-semibold text-white/80">
              <Link href="/explorar" className="hover:text-white">Explorar</Link>
              <span aria-hidden="true"> / </span>
              <Link href={`/explorar?categoria=${category.slug}`} className="hover:text-white">{category.name}</Link>
            </nav>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-white/90">
              {category.emoji} {category.name}
            </p>
            <h1 className="mb-3 text-4xl font-extrabold md:text-5xl">{concept.name}</h1>
            <p className="mb-6 max-w-2xl text-lg text-white/90">{concept.summary}</p>
            <FavoriteButton slug={concept.slug} name={concept.name} variant="full" />
          </div>
          <Mascot mood="happy" floating className="mx-auto hidden w-40 md:block" />
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-12">
        <InfoBlock emoji="💡" title="Explicación sencilla">
          <p className="text-lg">{concept.explanation}</p>
        </InfoBlock>

        <InfoBlock emoji="🎯" title="¿Para qué sirve?">
          <p>{concept.purpose}</p>
        </InfoBlock>

        <InfoBlock emoji="⚙️" title="¿Cómo funciona?">
          <ol className="space-y-3">
            {concept.howItWorks.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-iris to-volt text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </InfoBlock>

        <FlowDiagram diagram={concept.diagram} />

        <InfoBlock emoji="🏠" title="Ejemplo cotidiano">
          <p className="rounded-2xl bg-aqua/10 p-4 text-ink">{concept.example}</p>
        </InfoBlock>

        <InfoBlock emoji="🌍" title="Aplicaciones reales">
          <ul className="grid gap-2 sm:grid-cols-2">
            {concept.applications.map((app) => (
              <li key={app} className="flex items-start gap-2 rounded-2xl bg-mist p-3">
                <span aria-hidden="true" className="text-aqua">●</span>
                {app}
              </li>
            ))}
          </ul>
        </InfoBlock>

        <section className="flex items-start gap-4 rounded-3xl bg-sun/20 p-6 ring-1 ring-sun/50">
          <span className="text-3xl" aria-hidden="true">🤩</span>
          <div>
            <h2 className="mb-1 text-xl font-extrabold text-ink">Dato curioso</h2>
            <p className="text-ink/80">{concept.funFact}</p>
          </div>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="relacionados" className="pt-6">
            <h2 id="relacionados" className="mb-5 text-2xl font-extrabold text-ink">Conceptos relacionados</h2>
            <div className="grid gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <ConceptCard key={item.slug} concept={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
