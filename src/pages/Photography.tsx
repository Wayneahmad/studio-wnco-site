import { useMemo, useState } from "react";
import SectionHeader from "../components/SectionHeader";

type Photo = {
  id: string;
  src: string;
  alt: string;
  category: "Portraits" | "Events" | "Brand";
};

const PHOTOS: Photo[] = [
  {
    id: "p1",
    src: "/images/portrait-1.jpg",
    alt: "Portrait",
    category: "Portraits",
  },
  {
    id: "p2",
    src: "/images/portrait-2.jpg",
    alt: "Portrait",
    category: "Portraits",
  },
  { id: "e1", src: "/images/event-1.jpg", alt: "Event", category: "Events" },
  { id: "e2", src: "/images/event-2.jpg", alt: "Event", category: "Events" },
  { id: "b1", src: "/images/brand-1.jpg", alt: "Brand", category: "Brand" },
  { id: "b2", src: "/images/brand-2.jpg", alt: "Brand", category: "Brand" },
];

const TABS = ["All", "Portraits", "Events", "Brand"] as const;
type Tab = (typeof TABS)[number];

export default function Photography() {
  const [tab, setTab] = useState<Tab>("All");
  const items = useMemo(
    () => (tab === "All" ? PHOTOS : PHOTOS.filter((p) => p.category === tab)),
    [tab]
  );

  return (
    <section className="py-[var(--space-10)]">
      <div className="container-standard">
        <SectionHeader
          title="Photography"
          subtitle="Curated work across portraits, events, and brand imagery."
        />

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-[var(--radius-full)] border border-[var(--border-subtle)]
              ${
                tab === t ? "bg-[var(--bg-soft)]" : "hover:bg-[var(--bg-soft)]"
              }`}
              aria-pressed={tab === t}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <li
              key={p.id}
              className="group overflow-hidden rounded-[var(--radius-l)] border border-[var(--border-subtle)] bg-[var(--bg-default)]"
            >
              {/* Replace with real images; these boxes are placeholders if images missing */}
              <div className="aspect-[4/3] bg-[var(--bg-soft)] relative">
                <img
                  src={p.src}
                  alt={p.alt}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-[1.02] transition"
                  onError={(e) => {
                    // graceful placeholder if image missing
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "color-mix(in oklab, black 6%, transparent)",
                  }}
                />
              </div>
              <div className="p-3 text-sm text-[var(--text-muted)]">
                {p.category}
              </div>
            </li>
          ))}
        </ul>

        {/* Licensing note */}
        <div className="mt-8 rounded-[var(--radius-l)] border border-[var(--border-subtle)] bg-[var(--bg-soft)] p-4 text-sm text-[var(--text-muted)]">
          For commercial licensing or retouching requests, please{" "}
          <a
            className="text-[var(--link-default)] hover:text-[var(--link-hover)]"
            href="/contact"
          >
            get in touch
          </a>
          .
        </div>
      </div>
    </section>
  );
}
