import clsx from "clsx";

export default function Hero({
  avatarSrc,
  avatarAlt = "",
  name,
  title,
  role,
  description,
  socials = [],
  className,
  showBackgroundTints = true,
}) {
  return (
    <section
      className={clsx(
        "relative overflow-hidden bg-[var(--bg-default)]",
        className
      )}
    >
      {showBackgroundTints && (
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(900px_300px_at_12%_15%,color-mix(in_oklab,var(--brand-soft)_88%,transparent),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(900px_280px_at_86%_78%,color-mix(in_oklab,var(--link-default)_16%,transparent),transparent_60%)]" />
        </div>
      )}

      <div className="container-standard py-[var(--space-10)]">
        {(avatarSrc || name) && (
          <div className="flex items-center gap-3">
            {avatarSrc && (
              <img
                src={avatarSrc}
                alt={avatarAlt}
                className="h-12 w-12 rounded-full ring-2 ring-[var(--bg-default)] shadow-[var(--elev-1)]"
                loading="lazy"
              />
            )}
            {name && <p className="text-sm text-[var(--text-muted)]">{name}</p>}
          </div>
        )}

        <h1
          className="mt-[var(--space-4)] max-w-3xl text-4xl sm:text-5xl font-semibold tracking-[-0.01em] text-[var(--text-default)]"
          style={{ fontFamily: "var(--font-brand)" }}
        >
          {title}
        </h1>

        {role && (
          <p className="mt-[var(--space-6)] text-[15px] leading-5 font-medium text-[var(--text-default)]">
            {role}
          </p>
        )}

        {description && (
          <p className="mt-[var(--space-6)] max-w-2xl text-[15px] leading-[1.45] tracking-[-0.005em] text-[var(--text-muted)]">
            {description}
          </p>
        )}

        {socials.length > 0 && (
          <div className="mt-[var(--space-4)] flex items-center gap-5 text-[var(--text-muted)]">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                className="transition hover:opacity-80"
              >
                {s.icon}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
