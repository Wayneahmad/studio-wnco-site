// src/pages/About.tsx
import SectionHeader from "../components/SectionHeader";

export default function About() {
  return (
    <section className="py-[var(--space-10)]">
      <div className="container-standard">
        <SectionHeader
          title="About"
          subtitle="Short bio, approach, toolset, clients."
        />
        <div className="rounded-[var(--radius-l)] border border-[var(--border-subtle)] p-[var(--space-6)]">
          Wireframe content here.
        </div>
      </div>
    </section>
  );
}
