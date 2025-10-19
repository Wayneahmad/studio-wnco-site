// src/components/PhotosMarquee.jsx
export default function PhotosMarquee({
  from = 2,
  to = 7,
  speed = "36s",
  overlapHero = true,
  width = "wide", // "container" | "wide" | "bleed"
}) {
  const base = import.meta.env.BASE_URL || "/";
  const imgs = Array.from(
    { length: to - from + 1 },
    (_, i) => `${base}headshots/${i + from}.jpg`
  );
  const sequence = [...imgs, ...imgs];

  // width presets
  const wrapper =
    width === "bleed"
      ? // full-bleed, centered 100vw (no side padding so the mask can touch edges)
        "relative left-1/2 -translate-x-1/2 w-screen max-w-[100vw]"
      : width === "wide"
      ? // slightly wider than your usual content column
        "mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8" // tweak 78rem → 80–88rem to taste
      : // exact site column
        "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

  return (
    <section
      className={[
        "relative overflow-x-clip",
        overlapHero ? "-mt-6 sm:-mt-10 lg:-mt-14" : "",
      ].join(" ")}
      aria-label="Featured photography reel"
    >
      <style>{`
        @keyframes pm-marquee { 0% {transform:translateX(0)} 100% {transform:translateX(-50%)} }
        @media (prefers-reduced-motion: reduce) { .pm-reduce { animation: none !important } }
      `}</style>

      <div className={wrapper}>
        <div
          className="
            relative py-6 px-8 sm:px-10
            overflow-visible
            [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]
            [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]
          "
        >
          <ul
            className="flex w-max gap-4 sm:gap-6 will-change-transform pm-reduce"
            style={{
              animation: `pm-marquee var(--pm-speed, ${speed}) linear infinite`,
              "--pm-speed": speed,
            }}
          >
            {[...sequence].map((src, i) => {
              const cardW =
                "flex-none w-[68vw] xs:w-[56vw] sm:w-[42vw] md:w-[30vw] lg:w-[240px] xl:w-[260px]";
              const pose =
                i % imgs.length === 0
                  ? "rotate-[-2deg] translate-y-2"
                  : i % imgs.length === 1
                  ? "rotate-[1.5deg] -translate-y-1"
                  : i % imgs.length === 2
                  ? "rotate-[-1deg] translate-y-3"
                  : i % imgs.length === 3
                  ? "rotate-[2deg] -translate-y-2"
                  : "rotate-[-1.5deg] translate-y-1";

              return (
                <li key={`${src}-${i}`} className={`${cardW} relative`}>
                  <div className={pose} style={{ transformOrigin: "center" }}>
                    <figure className="relative overflow-hidden rounded-[1.25rem] ring-1 ring-[var(--border-subtle)] bg-[var(--bg-default)] [filter:drop-shadow(0_10px_20px_rgba(0,0,0,.12))]">
                      <img
                        src={src}
                        alt=""
                        className="block w-full h-56 sm:h-60 lg:h-64 object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "color-mix(in oklab, var(--brand-soft) 8%, transparent)",
                        }}
                      />
                    </figure>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
