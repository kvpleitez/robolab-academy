import type { ConceptDiagram } from "@/types";

/** Diagrama sencillo de flujo: cajas conectadas por flechas. */
export default function FlowDiagram({ diagram }: { diagram: ConceptDiagram }) {
  const colors = ["bg-iris", "bg-volt", "bg-aqua", "bg-sun"];
  return (
    <figure
      className="rounded-3xl border border-iris/15 bg-white p-6 shadow-sm"
      aria-label={`Diagrama: ${diagram.title}`}
    >
      <figcaption className="mb-5 text-sm font-semibold uppercase tracking-wider text-iris">
        {diagram.title}
      </figcaption>
      <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        {diagram.steps.map((step, i) => (
          <li key={step} className="flex flex-1 flex-col items-center gap-2 sm:flex-row">
            <div
              className={`flex w-full flex-1 flex-col items-center rounded-2xl px-3 py-4 text-center text-white shadow-md ${colors[i % colors.length]}`}
            >
              <span className="mb-1 grid h-6 w-6 place-items-center rounded-full bg-white/25 text-xs font-bold">
                {i + 1}
              </span>
              <span className="text-sm font-bold">{step}</span>
            </div>
            {i < diagram.steps.length - 1 && (
              <span aria-hidden="true" className="text-2xl font-bold text-iris sm:px-1">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
