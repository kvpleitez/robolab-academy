"use client";

import Mascot from "@/components/Mascot";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <Mascot mood="oops" className="w-40" />
      <h1 className="mt-6 text-3xl font-extrabold">¡Ups! Algo falló en el laboratorio</h1>
      <p className="mt-2 text-ink/70">Ocurrió un error inesperado. Puedes intentarlo de nuevo.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-full bg-gradient-to-r from-iris to-volt px-8 py-3 font-bold text-white shadow-lg"
      >
        Reintentar
      </button>
    </section>
  );
}
