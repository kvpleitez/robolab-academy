interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionTitle({ eyebrow, title, subtitle, align = "left" }: SectionTitleProps) {
  return (
    <div className={`mb-8 ${align === "center" ? "text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-iris">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-extrabold text-ink md:text-4xl">{title}</h2>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-lg text-ink/70 ${align === "center" ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
    </div>
  );
}
