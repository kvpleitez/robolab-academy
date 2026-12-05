import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <Logo light />
          <p className="text-sm text-white/70">
            Aprende inteligencia artificial y robótica desde cero, a tu ritmo y sin complicaciones.
          </p>
        </div>
        <nav aria-label="Enlaces del pie de página">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-aqua">Explora</h2>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link className="hover:text-white" href="/explorar">Catálogo de conceptos</Link></li>
            <li><Link className="hover:text-white" href="/laboratorio">Laboratorio de trivia</Link></li>
            <li><Link className="hover:text-white" href="/acerca-de">Acerca de la plataforma</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-aqua">Hecho con</h2>
          <p className="text-sm text-white/80">Next.js · React · TypeScript · Tailwind CSS · Vibe Coding</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} RoboLab Academy · Explore. Learn. Imagine.
      </div>
    </footer>
  );
}
