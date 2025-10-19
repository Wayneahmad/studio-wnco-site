import SectionHeader from "../components/SectionHeader";
export default function Services() {
  return (
    <section className="py-[var(--space-10)]">
      <div className="container-standard">
        <SectionHeader
          title="Services"
          subtitle="Web (Next/Astro), Data/Automation, Photography/Video"
        />
        {/* Process, pricing guidance, FAQs, CTA — build as cards/accordions */}
        <div className="rounded-[var(--radius-l)] border border-[var(--border-subtle)] p-[var(--space-6)]">
          Wireframe
        </div>
      </div>
    </section>
  );
}
