import Link from "next/link";
import Mascot from "@/components/Mascot";

export default function ConceptNotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <Mascot mood="thinking" className="w-40" />
      <h1 className="mt-6 text-3xl font-extrabold">Ese concepto no existe… todavía</h1>
      <p className="mt-2 text-ink/70">Revisa el enlace o busca en el catálogo.</p>
      <Link href="/explorar" className="mt-6 rounded-full bg-gradient-to-r from-iris to-volt px-6 py-3 font-bold text-white shadow-lg">
        Volver a explorar
      </Link>
    </section>
  );
}
