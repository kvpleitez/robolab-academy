import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="RoboLab Academy, ir al inicio">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-iris to-aqua text-xl shadow-lg shadow-iris/30 transition-transform group-hover:rotate-6">
        🤖
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-extrabold ${light ? "text-white" : "text-ink"}`}>
          RoboLab <span className="text-aqua">Academy</span>
        </span>
        <span className={`block text-[11px] font-medium tracking-wide ${light ? "text-white/70" : "text-ink/60"}`}>
          Explore. Learn. Imagine.
        </span>
      </span>
    </Link>
  );
}
