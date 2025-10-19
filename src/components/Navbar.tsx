import { NavLink, Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const nav = [
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/photography", label: "Photography" },
  { to: "/about", label: "About" },
  { to: "/articles", label: "Articles" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[color-mix(in oklab,var(--bg-default) 92%,transparent)] backdrop-blur">
      <div className="container-standard">
        <div className="flex items-center justify-between py-4">
          <Link
            to="/"
            className="font-semibold tracking-tight text-[var(--text-default)]"
          >
            STUDIO WNCO
          </Link>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-6 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-default)] px-4 py-2 shadow-[var(--elev-1)]">
              {nav.map((i) => (
                <li key={i.to}>
                  <NavLink
                    to={i.to}
                    className={({ isActive }) =>
                      `text-sm ${
                        isActive
                          ? "text-[var(--text-default)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-default)]"
                      }`
                    }
                  >
                    {i.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden md:block">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
