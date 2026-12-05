export type CategorySlug =
  | "inteligencia-artificial"
  | "robotica"
  | "electronica"
  | "programacion"
  | "sistemas-inteligentes"
  | "tecnologias-emergentes";

export interface Category {
  slug: CategorySlug;
  name: string;
  emoji: string;
  description: string;
  /** Clases Tailwind del degradado de la categoría */
  gradient: string;
}

export interface ConceptDiagram {
  title: string;
  steps: string[];
}

export interface Concept {
  slug: string;
  name: string;
  category: CategorySlug;
  summary: string;
  explanation: string;
  purpose: string;
  howItWorks: string[];
  example: string;
  applications: string[];
  funFact: string;
  related: string[];
  diagram: ConceptDiagram;
}

export interface ConceptsResponse {
  total: number;
  query: string;
  category: CategorySlug | null;
  concepts: Concept[];
}

export interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Curiosity {
  emoji: string;
  title: string;
  text: string;
}
