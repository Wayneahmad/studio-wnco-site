import SectionHeader from "../components/SectionHeader";
import { projects } from "../data/projects";
import { Link, useSearchParams } from "react-router-dom";

const filters = ["All", "Web", "Data", "Creative"] as const;

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const f = (params.get("type") || "All") as (typeof filters)[number];
  const filtered = projects.filter((p) => (f === "All" ? true : p.type === f));
  return (
    <section className="py-[var(--space-10)]">
      <div className="container-standard">
        <SectionHeader
          title="Projects"
          subtitle="Filter by type, open case studies."
        />
        <div className="mb-6 flex gap-2">
          {filters.map((x) => (
            <button
              key={x}
              onClick={() => setParams(x === "All" ? {} : { type: x })}
              className={`px-4 py-2 rounded-[var(--radius-full)] border ${
                f === x ? "bg-[var(--bg-soft)]" : "hover:bg-[var(--bg-soft)]"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {filtered.map((p) => (
            <li
              key={p.slug}
              className="rounded-[var(--radius-l)] border border-[var(--border-subtle)] overflow-hidden"
            >
              <div className="aspect-[16/10] bg-[var(--bg-soft)]" />
              <div className="p-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {p.summary}
                </p>
                <Link
                  to={`/projects/${p.slug}`}
                  className="mt-3 inline-block text-sm text-[var(--link-default)] hover:text-[var(--link-hover)]"
                >
                  Case study →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
