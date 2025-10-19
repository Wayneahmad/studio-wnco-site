import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-[var(--space-10)] border-t border-[var(--border-subtle)]">
      <div className="container-standard py-[var(--space-6)] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--text-muted)]">
          © {new Date().getFullYear()} Wayne Studio — London
        </p>
        <nav className="text-sm flex gap-4">
          <Link
            to="/legal"
            className="text-[var(--text-muted)] hover:text-[var(--text-default)]"
          >
            Privacy
          </Link>
          <Link
            to="/legal"
            className="text-[var(--text-muted)] hover:text-[var(--text-default)]"
          >
            Terms
          </Link>
          <Link
            to="/legal"
            className="text-[var(--text-muted)] hover:text-[var(--text-default)]"
          >
            Cookies
          </Link>
        </nav>
      </div>
    </footer>
  );
}
