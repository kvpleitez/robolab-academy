import type { Metadata } from "next";
import Quiz from "@/components/Quiz";
import SectionTitle from "@/components/SectionTitle";
import { trivia } from "@/data/trivia";

export const metadata: Metadata = {
  title: "Laboratorio",
  description: "Pon a prueba lo que aprendiste con una trivia interactiva de tecnología y robótica.",
};

export default function LaboratorioPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <SectionTitle
        eyebrow="Laboratorio"
        title="Trivia RoboLab"
        subtitle="Responde, recibe retroalimentación inmediata y mejora tu puntuación."
        align="center"
      />
      <Quiz questions={trivia} />
    </div>
  );
}
