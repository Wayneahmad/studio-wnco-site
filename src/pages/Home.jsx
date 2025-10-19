import { Link } from "react-router-dom";
import Hero from "../components/Hero2";
import PhotosMarquee from "../components/PhotosMarquee";
import ServicesShowcase from "../components/ServicesShowcase";
import PageChrome, { FullBleed } from "../layout/PageChrome";

export default function Home() {
  return (
    <PageChrome panelMaxW="max-w-[78rem]">
      {/* HERO */}
      <Hero
        avatarSrc="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&crop=faces&auto=format&q=80"
        avatarAlt="Wayne Ahmad portrait"
        name="Wayne Ahmad"
        title="Software designer, photographer, and entrepreneur."
        role="Founder & CEO, Waynco Studios"
        description="I'm Wayne, a software designer and entrepreneur based in London, UK. I'm the founder and CEO of Waynco Studios, where we develop technologies that empower regular people and businesses to grow their brand using technology."
        socials={[
          { name: "x", href: "#", icon: <IconX /> },
          { name: "instagram", href: "#", icon: <IconInstagram /> },
          { name: "github", href: "#", icon: <IconGitHub /> },
          { name: "linkedin", href: "#", icon: <IconLinkedIn /> },
        ]}
      />

      {/* FULL-BLEED MARQUEE */}
      <FullBleed>
        <PhotosMarquee overlapHero={false} width="bleed" speed="38s" />
      </FullBleed>

      {/* TRANSITION BAND (match the panel so it looks seamless) */}
      <div className="relative z-[1] bg-[var(--panel-bg)] h-[72px] sm:h-[84px] -mt-[var(--space-3)]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-8 inset-x-0 h-8"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.06), rgba(0,0,0,0))",
            opacity: 0.25,
          }}
        />
      </div>

      {/* SERVICES (it already uses soft backgrounds; no change needed) */}
      <ServicesShowcase />

      {/* CONTACT CTA */}
      <section className="py-[var(--space-10)]">
        <div className="container-standard rounded-[var(--radius-2xl)] border border-[var(--border-subtle)] bg-[var(--brand-soft)] p-[var(--space-8)] text-center">
          <h3
            className="text-2xl font-semibold"
            style={{ fontFamily: "var(--font-brand)" }}
          >
            Have a project in mind?
          </h3>
          <p className="mt-2 text-[var(--text-muted)]">
            Let’s design it visually and ship it fast.
          </p>
          <div className="mt-6">
            <Link
              to="/contact"
              className="inline-block px-6 py-3 rounded-[var(--radius-full)] bg-[var(--brand-solid)] text-white hover:opacity-90 transition"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </PageChrome>
  );
}
/* ==== Icons (inline SVG, no deps) ==== */
function IconX() {
  return (
    <a href="#" aria-label="X" className="hover:text-neutral-900">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="currentColor"
          d="M3 3l7.5 9L3 21h3l6-7.2L18.9 21H21l-7.8-9L21 3h-3l-5.7 6.9L5.1 3H3z"
        />
      </svg>
    </a>
  );
}
function IconInstagram() {
  return (
    <a href="#" aria-label="Instagram" className="hover:text-neutral-900">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="currentColor"
          d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.75-.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
        />
      </svg>
    </a>
  );
}
function IconGitHub() {
  return (
    <a href="#" aria-label="GitHub" className="hover:text-neutral-900">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.77.6-3.36-1.18-3.36-1.18a2.65 2.65 0 0 0-1.11-1.47c-.9-.62.07-.61.07-.61a2.1 2.1 0 0 1 1.53 1.03 2.14 2.14 0 0 0 2.92.83 2.14 2.14 0 0 1 .64-1.34c-2.22-.25-4.56-1.11-4.56-4.95A3.88 3.88 0 0 1 6.7 7.4a3.6 3.6 0 0 1 .1-2.66s.84-.27 2.75 1.03a9.4 9.4 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03a3.6 3.6 0 0 1 .1 2.66 3.88 3.88 0 0 1 1.03 2.7c0 3.85-2.35 4.69-4.58 4.94a2.4 2.4 0 0 1 .68 1.87v2.77c0 .27.18.58.68.48A10 10 0 0 0 12 2Z"
        />
      </svg>
    </a>
  );
}
function IconLinkedIn() {
  return (
    <a href="#" aria-label="LinkedIn" className="hover:text-neutral-900">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6.94 8.5V21H3.5V8.5h3.44ZM5.2 3A2.2 2.2 0 1 1 3 5.2 2.2 2.2 0 0 1 5.2 3ZM13.5 8.5V10h.05a4 4 0 0 1 3.6-2c3.86 0 4.57 2.54 4.57 5.84V21h-3.44v-5.45c0-1.3-.02-2.97-1.81-2.97-1.82 0-2.1 1.42-2.1 2.87V21H10v-12.5h3.5Z"
        />
      </svg>
    </a>
  );
}
