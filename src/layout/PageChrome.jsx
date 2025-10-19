export default function PageChrome({
  children,
  panelMaxW = "max-w-[78rem]", // change to 84/88rem to taste
  withRing = true,
  withShadow = true,
}) {
  return (
    <div className="relative min-h-screen">
      {/* Center panel behind everything (NOT negative z-index) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className={`mx-auto ${panelMaxW} h-full`}>
          <div
            className={[
              "h-full w-full bg-[var(--panel-bg)]",
              withRing ? "ring-1 ring-[var(--panel-ring)]" : "",
              withShadow ? "[box-shadow:var(--panel-shadow)]" : "",
            ].join(" ")}
          />
        </div>
      </div>

      {/* Your site content sits above the panel */}
      <main className="relative z-10">{children}</main>
    </div>
  );
}

/* Helper for edge-to-edge sections (like your marquee) */
export function FullBleed({ children }) {
  return (
    <div className="relative left-1/2 -translate-x-1/2 w-screen max-w-[100vw]">
      {children}
    </div>
  );
}
