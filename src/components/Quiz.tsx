"use client";

import Link from "next/link";
import { useState } from "react";
import Mascot, { type MascotMood } from "@/components/Mascot";
import type { TriviaQuestion } from "@/types";

export default function Quiz({ questions }: { questions: TriviaQuestion[] }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  const total = questions.length;
  const question = questions[current];
  const answered = selected !== null;

  const choose = (index: number) => {
    if (answered) return;
    setSelected(index);
    if (index === question.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (current + 1 >= total) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  };

  if (!started) {
    return (
      <div className="flex flex-col items-center rounded-[2rem] bg-white p-8 text-center shadow-lg ring-1 ring-iris/10">
        <Mascot mood="happy" floating className="w-40" />
        <h2 className="mt-4 text-2xl font-extrabold">¿Listo para el reto?</h2>
        <p className="mt-2 max-w-md text-ink/70">
          Son {total} preguntas de selección múltiple. Verás al instante si acertaste y por qué.
        </p>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="mt-6 rounded-full bg-gradient-to-r from-iris to-volt px-8 py-3 text-lg font-extrabold text-white shadow-lg shadow-iris/30"
        >
          Comenzar trivia
        </button>
      </div>
    );
  }

  if (finished) {
    const ratio = score / total;
    const mood: MascotMood = ratio >= 0.7 ? "celebrate" : ratio >= 0.4 ? "happy" : "oops";
    const message =
      ratio >= 0.9
        ? "¡Increíble! Eres todo un/a experto/a en robótica."
        : ratio >= 0.7
          ? "¡Muy bien! Dominas lo básico."
          : ratio >= 0.4
            ? "¡Buen comienzo! Repasa los conceptos y vuelve a intentarlo."
            : "¡Sigue explorando! Cada intento te hace aprender más.";
    return (
      <div className="flex flex-col items-center rounded-[2rem] bg-white p-8 text-center shadow-lg ring-1 ring-iris/10" role="status" aria-live="polite">
        <Mascot mood={mood} floating className="w-40" />
        <p className="mt-4 text-sm font-bold uppercase tracking-widest text-iris">Puntuación final</p>
        <p className="text-6xl font-extrabold text-ink">
          {score}<span className="text-3xl text-ink/40"> / {total}</span>
        </p>
        <p className="mt-3 max-w-md text-lg text-ink/80">{message}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={restart} className="rounded-full bg-gradient-to-r from-iris to-volt px-8 py-3 font-extrabold text-white shadow-lg">
            Volver a intentarlo
          </button>
          <Link href="/explorar" className="rounded-full bg-white px-8 py-3 font-bold text-ink ring-2 ring-iris/30 hover:bg-iris/10">
            Seguir explorando
          </Link>
        </div>
      </div>
    );
  }

  const isCorrect = selected === question.correctIndex;
  const letters = ["A", "B", "C", "D"];

  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-lg ring-1 ring-iris/10 md:p-8">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm font-bold text-ink/70">
          <span>Pregunta {current + 1} de {total}</span>
          <span>Puntos: {score}</span>
        </div>
        <div
          className="h-3 overflow-hidden rounded-full bg-mist"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={current + (answered ? 1 : 0)}
          aria-label="Progreso de la trivia"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-iris via-volt to-aqua transition-all duration-500"
            style={{ width: `${((current + (answered ? 1 : 0)) / total) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="mb-5 text-2xl font-extrabold text-ink">{question.question}</h2>

      <ul className="space-y-3">
        {question.options.map((option, i) => {
          const isThisCorrect = i === question.correctIndex;
          const isThisSelected = i === selected;
          let style = "bg-mist text-ink ring-1 ring-iris/15 hover:bg-iris/10";
          if (answered && isThisCorrect) style = "bg-emerald-100 text-emerald-900 ring-2 ring-emerald-500";
          else if (answered && isThisSelected) style = "bg-red-100 text-red-900 ring-2 ring-red-400";
          else if (answered) style = "bg-mist text-ink/50 ring-1 ring-iris/10";

          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => choose(i)}
                disabled={answered}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-semibold transition-colors disabled:cursor-default ${style}`}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-sm font-extrabold text-iris">
                  {letters[i]}
                </span>
                <span className="flex-1">{option}</span>
                {answered && isThisCorrect && <span aria-hidden="true">✅</span>}
                {answered && isThisSelected && !isThisCorrect && <span aria-hidden="true">❌</span>}
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite" className="mt-5 min-h-[1px]">
        {answered && (
          <div className={`flex items-start gap-3 rounded-2xl p-4 ${isCorrect ? "bg-emerald-50 text-emerald-900" : "bg-red-50 text-red-900"}`}>
            <Mascot mood={isCorrect ? "celebrate" : "oops"} className="w-14 shrink-0" title="Robi reacciona a tu respuesta" />
            <div>
              <p className="font-extrabold">{isCorrect ? "¡Correcto!" : "Casi, ¡sigue intentando!"}</p>
              <p className="text-sm">{question.explanation}</p>
            </div>
          </div>
        )}
      </div>

      {answered && (
        <button
          type="button"
          onClick={next}
          className="mt-5 rounded-full bg-gradient-to-r from-iris to-volt px-8 py-3 font-extrabold text-white shadow-lg"
        >
          {current + 1 >= total ? "Ver mi puntuación" : "Siguiente pregunta"}
        </button>
      )}
    </div>
  );
}
