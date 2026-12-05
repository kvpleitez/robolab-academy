export default function Spinner({ label = "Cargando…" }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-3 py-16 text-ink/70">
      <span className="h-12 w-12 animate-spin-slow rounded-full border-4 border-iris/20 border-t-aqua" />
      <span className="font-semibold">{label}</span>
    </div>
  );
}
