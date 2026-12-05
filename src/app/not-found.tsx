import Link from "next/link";
import Mascot from "@/components/Mascot";

export const metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <Mascot mood="thinking" floating className="w-44" />
      <p className="mt-6 text-6xl font-extrabold text-iris">404</p>
      <h1 className="mt-2 text-3xl font-extrabold">Robi no encontró esta página</h1>
      <p className="mt-2 text-ink/70">
        Parece que este circuito no lleva a ninguna parte. Vuelve al inicio o explora los conceptos.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-gradient-to-r from-iris to-volt px-6 py-3 font-bold text-white shadow-lg">
          Ir al inicio
        </Link>
        <Link href="/explorar" className="rounded-full bg-white px-6 py-3 font-bold text-ink ring-2 ring-iris/30">
          Explorar conceptos
        </Link>
      </div>
    </section>
  );
}
