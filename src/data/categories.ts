import type { Category, CategorySlug } from "@/types";

export const categories: Category[] = [
  {
    slug: "inteligencia-artificial",
    name: "Inteligencia Artificial",
    emoji: "🧠",
    description: "Máquinas que aprenden de los datos para reconocer, predecir y decidir.",
    gradient: "from-iris to-volt",
  },
  {
    slug: "robotica",
    name: "Robótica",
    emoji: "🤖",
    description: "Cómo se diseñan máquinas que perciben el mundo y se mueven en él.",
    gradient: "from-volt to-aqua",
  },
  {
    slug: "electronica",
    name: "Electrónica",
    emoji: "🔌",
    description: "Las placas y los circuitos que dan vida a tus proyectos.",
    gradient: "from-aqua to-volt",
  },
  {
    slug: "programacion",
    name: "Programación",
    emoji: "💻",
    description: "El lenguaje con el que le explicamos a una máquina qué hacer.",
    gradient: "from-ink to-iris",
  },
  {
    slug: "sistemas-inteligentes",
    name: "Sistemas inteligentes",
    emoji: "🏠",
    description: "Objetos conectados y procesos que se automatizan solos.",
    gradient: "from-sun to-iris",
  },
  {
    slug: "tecnologias-emergentes",
    name: "Tecnologías emergentes",
    emoji: "🚀",
    description: "Lo último que está cambiando la forma en que vivimos.",
    gradient: "from-iris to-sun",
  },
];

export function getCategory(slug: CategorySlug): Category {
  const found = categories.find((c) => c.slug === slug);
  if (!found) throw new Error(`Categoría desconocida: ${slug}`);
  return found;
}

export function isCategorySlug(value: string | null | undefined): value is CategorySlug {
  return categories.some((c) => c.slug === value);
}
