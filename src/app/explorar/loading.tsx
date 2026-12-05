import Spinner from "@/components/Spinner";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      <Spinner label="Preparando el catálogo…" />
    </div>
  );
}
