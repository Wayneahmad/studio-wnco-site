import SectionHeader from "../components/SectionHeader";
import { Link } from "react-router-dom";

type Article = { slug: string; title: string; summary: string; date: string };

const ARTICLES: Article[] = [
  {
    slug: "design-system-speed",
    title: "Design Systems that Ship Faster",
    summary: "Tokens, Tailwind v4, and a pragmatic component library.",
    date: "2025-09-01",
  },
  {
    slug: "s3-cloudfront-lawsite",
    title: "Static Hosting for Professional Firms",
    summary: "Why S3 + CloudFront is perfect for high-trust websites.",
    date: "2025-09-18",
  },
  {
    slug: "photo-brand-consistency",
    title: "Photographic Consistency in Brand Sites",
    summary: "Full-bleed, overlays, and color harmony.",
    date: "2025-10-03",
  },
];

export default function Articles() {
  return (
    <section className="py-[var(--space-10)]">
      <div className="container-standard">
        <SectionHeader
          title="Articles"
          subtitle="Short notes on design, development, and photography."
        />

        <ul className="grid gap-6">
          {ARTICLES.map((a) => (
            <li
              key={a.slug}
              className="rounded-[var(--radius-l)] border border-[var(--border-subtle)] bg-[var(--bg-default)] p-[var(--space-6)]"
            >
              <p className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
                {new Date(a.date).toLocaleDateString()}
              </p>
              <h3
                className="mt-2 text-lg font-semibold"
                style={{ fontFamily: "var(--font-brand)" }}
              >
                {a.title}
              </h3>
              <p className="mt-2 text-[var(--text-muted)]">{a.summary}</p>
              <Link
                to={`/articles/${a.slug}`}
                className="mt-3 inline-block text-sm text-[var(--link-default)] hover:text-[var(--link-hover)]"
              >
                Read more →
              </Link>
            </li>
          ))}
        </ul>

        {/* Optional: you can later add a Route for /articles/:slug and a simple markdown renderer. */}
      </div>
    </section>
  );
}
