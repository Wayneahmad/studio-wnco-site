import { FormEvent, useState } from "react";
import SectionHeader from "../components/SectionHeader";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    // For now, just simulate success.
    // Later: replace with a call to your API (API Gateway + Lambda + SES).
    setTimeout(() => setStatus("sent"), 600);
  };

  return (
    <section className="py-[var(--space-10)]">
      <div className="container-standard">
        <SectionHeader
          title="Contact"
          subtitle="Tell me a little about your project. I’ll reply promptly."
        />

        <form onSubmit={onSubmit} className="grid gap-4 max-w-2xl">
          <div className="grid gap-1">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              required
              className="rounded-[var(--radius-m)] border border-[var(--border-subtle)] bg-[var(--bg-default)] px-3 py-2"
            />
          </div>

          <div className="grid gap-1">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              className="rounded-[var(--radius-m)] border border-[var(--border-subtle)] bg-[var(--bg-default)] px-3 py-2"
            />
          </div>

          <div className="grid gap-1">
            <label htmlFor="phone">Phone (optional)</label>
            <input
              id="phone"
              type="tel"
              className="rounded-[var(--radius-m)] border border-[var(--border-subtle)] bg-[var(--bg-default)] px-3 py-2"
            />
          </div>

          <div className="grid gap-1">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows={6}
              required
              className="rounded-[var(--radius-m)] border border-[var(--border-subtle)] bg-[var(--bg-default)] px-3 py-2"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={status !== "idle"}
              className="px-5 py-2 rounded-[var(--radius-full)] bg-[var(--brand-solid)] text-white disabled:opacity-60"
            >
              {status === "idle" && "Send message"}
              {status === "sending" && "Sending…"}
              {status === "sent" && "Sent!"}
            </button>

            <p className="text-sm text-[var(--text-muted)]">
              Prefer to schedule?{" "}
              <a
                className="text-[var(--link-default)] hover:text-[var(--link-hover)]"
                href="https://calendly.com/"
              >
                Book a quick call
              </a>
              .
            </p>
          </div>

          <p className="text-xs text-[var(--text-muted)]">
            By submitting, you agree to our{" "}
            <a
              className="text-[var(--link-default)] hover:text-[var(--link-hover)]"
              href="/legal"
            >
              Privacy Policy
            </a>
            .
          </p>
        </form>

        <div className="mt-10 grid gap-2 text-sm text-[var(--text-muted)]">
          <p>Location: London, UK</p>
          <p>Email: hello@example.com</p>
        </div>
      </div>
    </section>
  );
}
