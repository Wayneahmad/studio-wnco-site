// src/sections/ServicesShowcase.jsx
import { Link } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";

export default function ServicesShowcase({
  eyebrow = "Services",
  title = "We help you identify, explore and respond to new opportunities.",
  subtitle = "Design, development and content—delivered with clarity and a premium finish.",
  image = `${import.meta.env.BASE_URL || "/"}web-dev.jpg`,
  items = [
    {
      h: "Web development",
      p: "Marketing sites, landing pages and product microsites using Next.js/Astro and Tailwind v4. Accessibility and performance by default.",
      to: "/services",
    },
    {
      h: "Application development",
      p: "Dashboards, internal tools and bespoke features. From UX prototypes to CI/CD deployments.",
      to: "/services",
    },
    {
      h: "Data & automation",
      p: "Python pipelines, checks and orchestration to remove manual steps and reduce delivery risk.",
      to: "/services",
    },
    {
      h: "Photography & video",
      p: "Headshots and brand visuals with consistent lighting and social-ready deliverables.",
      to: "/photography",
    },
  ],
  width = "container", // "container" | "wide"
}) {
  const wrapper =
    width === "wide"
      ? "mx-auto max-w-[78rem] px-4 sm:px-6 lg:px-8"
      : "container-standard";

  return (
    <section className="bg-[var(--bg-soft)] pt-[var(--space-6)] pb-[var(--space-12)]">
      <div className={wrapper}>
        {/* Intro with controlled measure */}
        <div className="mb-[var(--space-8)]">
          <div className="max-w-[60ch]">
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
            />
          </div>
        </div>

        {/* One grid row: both columns stretch to the same height on lg+ */}
        <div className="grid gap-[var(--space-8)] lg:grid-cols-12 lg:items-stretch">
          {/* ===== Left: Image column (stretches to match list height) ===== */}
          <figure
            className="
              relative lg:col-span-6
              overflow-hidden rounded-[1.5rem]
              bg-[var(--bg-default)] ring-1 ring-[var(--border-subtle)]
              [filter:drop-shadow(0_18px_40px_rgba(0,0,0,.12))]
              /* Match list height on lg+ */
              h-auto lg:h-full
            "
          >
            {/* On mobile/tablet use an aspect ratio; on lg+ fill the full column height */}
            <img
              src={image}
              alt=""
              className="
                block w-full
                aspect-[4/3] sm:aspect-[5/4] md:aspect-[4/3]
                lg:h-full lg:aspect-auto
                object-cover
              "
              loading="lazy"
              decoding="async"
            />

            {/* soft brand tint + bottom fade for ‘editorial’ finish */}
            <figcaption
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "color-mix(in oklab, var(--brand-soft) 6%, transparent)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
              style={{
                background:
                  "linear-gradient(to top, var(--bg-default), transparent)",
                opacity: 0.55,
              }}
            />
          </figure>

          {/* ===== Right: 4-item card stack ===== */}
          <div className="lg:col-span-6 flex">
            <ol
              className="
                relative flex-1 self-stretch
                rounded-[1.5rem] bg-[var(--bg-default)]
                ring-1 ring-[var(--border-subtle)] overflow-hidden
                divide-y divide-[var(--border-subtle)]
              "
            >
              {items.map((s, idx) => (
                <li key={s.h} className="group relative">
                  {/* short accent line between items (not first) */}
                  {idx > 0 && (
                    <div className="absolute left-[var(--space-7)] -top-px h-px w-10 bg-[var(--border-strong)]/60" />
                  )}

                  <div
                    className="
                      p-[var(--space-6)] sm:p-[var(--space-7)]
                      transition-colors group-hover:bg-[color-mix(in_oklab,var(--brand-soft)_6%,transparent)]
                    "
                  >
                    <h3
                      className="text-[1.0625rem] font-semibold tracking-tight"
                      style={{ fontFamily: "var(--font-brand)" }}
                    >
                      {s.h}
                    </h3>

                    <p className="mt-2 max-w-prose text-[var(--text-muted)] leading-relaxed">
                      {s.p}
                    </p>

                    <Link
                      to={s.to}
                      className="
                        mt-[var(--space-3)] inline-flex items-center gap-2 text-sm
                        text-[var(--link-default)] hover:text-[var(--link-hover)]
                        transition
                      "
                    >
                      Learn more
                      <span
                        className="inline-block translate-x-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* reassurance line */}
        <p className="mt-[var(--space-4)] text-sm text-[var(--text-muted)] max-w-prose">
          Fixed scopes, clear comms, and thoughtful handover docs with every
          engagement.
        </p>
      </div>
    </section>
  );
}
