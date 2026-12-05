import Link from "next/link";
import ConceptCard from "@/components/ConceptCard";
import Mascot from "@/components/Mascot";
import SectionTitle from "@/components/SectionTitle";
import { categories } from "@/data/categories";
import { concepts } from "@/data/concepts";
import { curiosities } from "@/data/trivia";

export default function HomePage() {
  const featured = [
    "inteligencia-artificial",
    "que-es-un-robot",
    "arduino",
    "ia-generativa",
  ]
    .map((slug) => concepts.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink via-iris to-volt text-white">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-aqua/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-sun/20 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="animate-rise">
            <p className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-bold tracking-wide backdrop-blur">
              ✨ Explore. Learn. Imagine.
            </p>
            <h1 className="mb-5 text-4xl font-extrabold leading-tight md:text-6xl">
              Bienvenido a <span className="text-aqua">RoboLab</span> Academy
            </h1>
            <p className="mb-8 max-w-xl text-lg text-white/85 md:text-xl">
              Descubre cómo piensan las máquinas, cómo se mueven los robots y cómo se crean los
              proyectos del futuro. Sin conocimientos previos, sin fórmulas complicadas.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/explorar"
                className="rounded-full bg-sun px-8 py-4 text-lg font-extrabold text-ink shadow-xl shadow-sun/40 transition-transform hover:-translate-y-1"
              >
                Comenzar a explorar 🚀
              </Link>
              <Link
                href="/laboratorio"
                className="rounded-full bg-white/15 px-8 py-4 text-lg font-bold text-white ring-2 ring-white/40 backdrop-blur transition-colors hover:bg-white/25"
              >
                Probar la trivia
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex max-w-sm flex-col items-center">
            <div className="relative mb-2 rounded-3xl rounded-bl-md bg-white px-5 py-3 text-ink shadow-xl">
              <p className="text-sm font-bold">¡Hola! Soy Robi 👋 ¿Listo para explorar la tecnología conmigo?</p>
            </div>
            <Mascot mood="happy" floating className="w-56 drop-shadow-2xl md:w-72" />
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <SectionTitle
          eyebrow="Categorías"
          title="Elige tu camino"
          subtitle="Seis áreas para entender la tecnología que te rodea. Toca una para ver sus conceptos."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const total = concepts.filter((c) => c.category === cat.slug).length;
            return (
              <li key={cat.slug}>
                <Link
                  href={`/explorar?categoria=${cat.slug}`}
                  className={`group flex h-full items-center gap-4 rounded-3xl bg-gradient-to-br ${cat.gradient} p-5 text-white shadow-lg transition-transform hover:-translate-y-1`}
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/20 text-3xl backdrop-blur" aria-hidden="true">
                    {cat.emoji}
                  </span>
                  <span>
                    <span className="block text-lg font-extrabold">{cat.name}</span>
                    <span className="block text-sm text-white/85">{cat.description}</span>
                    <span className="mt-1 block text-xs font-bold uppercase tracking-wider text-white/90">
                      {total} {total === 1 ? "concepto" : "conceptos"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* DESTACADOS */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <SectionTitle eyebrow="Destacados" title="Conceptos para empezar" subtitle="Cuatro ideas clave para dar tus primeros pasos." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((concept) => (
            <ConceptCard key={concept.slug} concept={concept} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/explorar" className="inline-block rounded-full bg-ink px-6 py-3 font-bold text-white transition-colors hover:bg-iris">
            Ver los {concepts.length} conceptos
          </Link>
        </div>
      </section>

      {/* CURIOSIDADES */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <SectionTitle eyebrow="Curiosidades" title="¿Sabías que…?" align="center" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {curiosities.map((item) => (
            <li key={item.title} className="rounded-3xl border border-sun/40 bg-white p-5 shadow-sm">
              <span className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-sun/20 text-2xl" aria-hidden="true">
                {item.emoji}
              </span>
              <h3 className="mb-1 font-extrabold text-ink">{item.title}</h3>
              <p className="text-sm text-ink/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-ink to-iris p-8 text-white md:p-12">
          <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
            <Mascot mood="celebrate" className="w-36 shrink-0" />
            <div className="flex-1">
              <h2 className="mb-2 text-2xl font-extrabold md:text-3xl">¿Listo para poner a prueba lo aprendido?</h2>
              <p className="text-white/80">Entra al laboratorio y responde 10 preguntas con retroalimentación inmediata.</p>
            </div>
            <Link href="/laboratorio" className="rounded-full bg-aqua px-8 py-4 font-extrabold text-ink shadow-lg transition-transform hover:-translate-y-1">
              Ir al laboratorio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
