import SectionHeader from "../components/SectionHeader";

export default function Legal() {
  return (
    <section className="py-[var(--space-10)]">
      <div className="container-standard">
        <SectionHeader title="Legal" subtitle="Privacy, Terms, and Cookies." />

        <div className="grid gap-[var(--space-8)] max-w-3xl">
          <article className="rounded-[var(--radius-l)] border border-[var(--border-subtle)] bg-[var(--bg-default)] p-[var(--space-6)]">
            <h3
              className="text-lg font-semibold"
              style={{ fontFamily: "var(--font-brand)" }}
            >
              Privacy Policy
            </h3>
            <p className="mt-2 text-[var(--text-muted)]">
              We collect only the information needed to respond to enquiries and
              deliver projects. Your data is not sold or shared with third
              parties except vendors required to deliver our services. You can
              request deletion at any time by contacting us.
            </p>
          </article>

          <article className="rounded-[var(--radius-l)] border border-[var(--border-subtle)] bg-[var(--bg-default)] p-[var(--space-6)]">
            <h3
              className="text-lg font-semibold"
              style={{ fontFamily: "var(--font-brand)" }}
            >
              Terms
            </h3>
            <p className="mt-2 text-[var(--text-muted)]">
              All work is quoted before commencement. Payment terms and
              licensing will be set out in the Statement of Work. By using this
              website you agree not to copy or redistribute content without
              permission.
            </p>
          </article>

          <article className="rounded-[var(--radius-l)] border border-[var(--border-subtle)] bg-[var(--bg-default)] p-[var(--space-6)]">
            <h3
              className="text-lg font-semibold"
              style={{ fontFamily: "var(--font-brand)" }}
            >
              Cookies
            </h3>
            <p className="mt-2 text-[var(--text-muted)]">
              We use minimal cookies for analytics and performance. You can
              disable cookies in your browser settings.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
