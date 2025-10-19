import clsx from "clsx";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <header
      className={clsx(
        "mb-[var(--space-6)]",
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
          {eyebrow}
        </p>
      )}
      <h2
        className="mt-2 text-2xl font-semibold"
        style={{ fontFamily: "var(--font-brand)" }}
      >
        {title}
      </h2>
      {subtitle && <p className="mt-2 text-[var(--text-muted)]">{subtitle}</p>}
    </header>
  );
}
