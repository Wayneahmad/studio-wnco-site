export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(1000px_320px_at_15%_20%,rgba(139,92,246,.28),transparent_60%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(900px_260px_at_85%_80%,rgba(34,211,238,.22),transparent_60%)]"
      />

      {/* ===== Hero ===== */}
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Avatar + heading + subcopy */}
        <section className="pt-10 sm:pt-14">
          <div className="flex items-start gap-4">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&crop=faces&auto=format&q=80"
              alt="Profile"
              className="h-12 w-12 rounded-full ring-2 ring-white shadow"
              loading="lazy"
            />
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Software designer, founder, and
            <br className="hidden sm:block" /> amateur astronaut.
          </h1>

          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-neutral-600">
            I'm Wayne, a software designer and entrepreneur based in New York
            City. I'm the founder and CEO of Planetaria, where we develop
            technologies that empower regular people to explore space on their
            own terms.
          </p>

          {/* Social row */}
          <div className="mt-6 flex items-center gap-4 text-neutral-600">
            <IconX />
            <IconInstagram />
            <IconGitHub />
            <IconLinkedIn />
          </div>
        </section>

        {/* ===== Image reel ===== */}
        <Photos />

        {/* <div className="h-16 sm:h-24" /> */}
      </main>
    </div>
  );
}

function Photos() {
  const imgs = [
    "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=1200&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=1200&q=80&auto=format&fit=crop",
  ];

  return (
    <section className="mt-10 sm:mt-12" aria-label="Photo reel">
      {/* Keep normal container */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Bleed the row past the container on large screens */}
        <div className="lg:-mx-16 xl:-mx-24 2xl:-mx-40">
          {/* Scroll on mobile, fixed on desktop */}
          <ul className="flex gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible px-1 sm:px-0">
            {imgs.map((src, i) => (
              <li
                key={src}
                className="
                  relative overflow-hidden rounded-[1.25rem] bg-white shadow
                  ring-1 ring-neutral-200
                  rotate-[-2deg] even:rotate-2
                  w-[72%] sm:w-[42%] lg:w-[22%]
                  flex-shrink-0 sm:flex-shrink
                "
              >
                <img
                  src={src}
                  alt=""
                  className="h-56 sm:h-64 lg:h-72 w-full object-cover"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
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
