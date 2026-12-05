import type { Metadata } from "next";
import Link from "next/link";
import Mascot from "@/components/Mascot";
import SectionTitle from "@/components/SectionTitle";
import { categories } from "@/data/categories";
import { concepts } from "@/data/concepts";

export const metadata: Metadata = {
  title: "Acerca de",
  description: "Conoce la misión de RoboLab Academy y las categorías que puedes explorar.",
};

export default function AcercaDePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <SectionTitle eyebrow="Acerca de" title="Una academia para curiosos del futuro" />
          <p className="mb-4 text-lg text-ink/80">
            RoboLab Academy es una plataforma educativa para personas interesadas en la Ingeniería en
            Inteligencia Artificial y la Robótica que quieren aprender desde cero. Aquí los conceptos se
            explican con palabras sencillas, ejemplos de la vida diaria y pequeños diagramas.
          </p>
          <p className="text-lg text-ink/80">
            Nuestro lema, <strong className="text-iris">Explore. Learn. Imagine.</strong>, resume el camino:
            explorar ideas, aprenderlas con calma e imaginar qué podrías crear con ellas.
          </p>
        </div>
        <Mascot mood="happy" floating className="mx-auto w-44" />
      </section>

      <section className="mt-16">
        <SectionTitle eyebrow="Objetivo educativo" title="¿Qué buscamos?" />
        <ul className="grid gap-4 md:grid-cols-3">
          {[
            { emoji: "🌱", title: "Empezar sin miedo", text: "No se requieren conocimientos previos, fórmulas ni código avanzado." },
            { emoji: "👀", title: "Aprender viendo", text: "Diagramas, ejemplos cotidianos y una mascota que acompaña el recorrido." },
            { emoji: "🧪", title: "Practicar jugando", text: "Una trivia en el laboratorio para comprobar lo aprendido al instante." },
          ].map((item) => (
            <li key={item.title} className="rounded-3xl border border-iris/10 bg-white p-6 shadow-sm">
              <span className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-aqua/15 text-2xl" aria-hidden="true">{item.emoji}</span>
              <h3 className="mb-1 text-lg font-extrabold">{item.title}</h3>
              <p className="text-ink/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <SectionTitle eyebrow="Categorías" title="Seis áreas para explorar" subtitle={`${concepts.length} conceptos distribuidos así:`} />
        <ul className="grid gap-4 md:grid-cols-2">
          {categories.map((cat) => {
            const items = concepts.filter((c) => c.category === cat.slug);
            return (
              <li key={cat.slug} className="overflow-hidden rounded-3xl border border-iris/10 bg-white shadow-sm">
                <div className={`flex items-center gap-3 bg-gradient-to-r ${cat.gradient} p-4 text-white`}>
                  <span className="text-3xl" aria-hidden="true">{cat.emoji}</span>
                  <h3 className="text-lg font-extrabold">{cat.name}</h3>
                </div>
                <div className="p-5">
                  <p className="mb-3 text-ink/70">{cat.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((c) => (
                      <li key={c.slug}>
                        <Link href={`/conceptos/${c.slug}`} className="rounded-full bg-mist px-3 py-1 text-sm font-semibold text-iris hover:bg-iris/10">
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-14 text-center">
        <Link href="/explorar" className="inline-block rounded-full bg-gradient-to-r from-iris to-volt px-8 py-4 text-lg font-extrabold text-white shadow-lg">
          Comenzar a explorar
        </Link>
      </div>
    </div>
  );
}
