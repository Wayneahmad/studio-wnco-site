import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";
import SectionHeader from "../components/SectionHeader";

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p)
    return (
      <section className="container-standard py-[var(--space-10)]">
        Not found.
      </section>
    );
  return (
    <section className="py-[var(--space-10)]">
      <div className="container-standard">
        <SectionHeader title={p.title} subtitle={`${p.type} project`} />
        <div className="grid md:grid-cols-3 gap-[var(--space-6)]">
          <div className="md:col-span-2 rounded-[var(--radius-l)] bg-[var(--bg-soft)] aspect-[16/9]" />
          <aside className="rounded-[var(--radius-l)] border border-[var(--border-subtle)] p-4">
            <h4 className="font-semibold">Stack</h4>
            <ul className="mt-2 text-sm text-[var(--text-muted)]">
              {p.stack?.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-[var(--space-6)]">
          <div className="md:col-span-2">
            <h3 className="font-semibold">Problem → Approach → Outcome</h3>
            <div className="mt-3 text-[var(--text-muted)]">
              Write the case narrative here.
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Results</h4>
            <ul className="mt-2 text-sm text-[var(--text-muted)]">
              {p.metrics?.map((m) => (
                <li key={m.label}>
                  {m.label}: {m.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Link
          to="/projects"
          className="mt-8 inline-block text-sm text-[var(--link-default)] hover:text-[var(--link-hover)]"
        >
          ← Back to projects
        </Link>
      </div>
    </section>
  );
}
