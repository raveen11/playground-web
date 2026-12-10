"use client";

import { useState } from "react";
import {
  IconArrowUpRight,
  IconCheck,
  IconGithub,
  IconLinkedin,
  IconMail,
} from "@/components/portfolio/Icons";

const EMAIL = "neupane.rabin11@gmail.com";
const PHONE = "+977 9842510254";
const TOPICS = ["Frontend / Cloud Role", "Architecture Consulting", "Collaboration"];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      name ? `[${topic}] Inquiry from ${name}` : `[${topic}] Portfolio Inquiry`
    );
    const body = encodeURIComponent(
      `Topic: ${topic}\nName: ${name || "Not provided"}\nEmail: ${senderEmail || "Not provided"}\n\n${message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatusMessage(
      `Opening your default email client addressed to ${EMAIL}.`
    );
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[var(--background)]"
    >
      <div className="portfolio-container">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] mb-2">
                Contact
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
                Let&apos;s work together
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                Reach out to discuss cloud-integrated React and Next.js engineering, frontend architecture, or collaborative web products.
              </p>
            </div>

            <div className="card-elevated rounded-2xl p-6 space-y-4 text-sm">
              <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
                <div>
                  <p className="text-xs font-mono text-[var(--muted)]">Email</p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-semibold text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                  >
                    {EMAIL}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-border)] text-xs font-semibold text-[var(--foreground)] inline-flex items-center gap-1.5 transition-colors shrink-0"
                >
                  {copied ? (
                    <>
                      <IconCheck className="w-3.5 h-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <IconMail className="w-3.5 h-3.5 text-[var(--accent)]" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="pb-3.5 border-b border-[var(--border-subtle)]">
                <p className="text-xs font-mono text-[var(--muted)]">Phone</p>
                <a
                  href="tel:+9779842510254"
                  className="font-semibold text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                >
                  {PHONE}
                </a>
              </div>

              <div className="pb-3.5 border-b border-[var(--border-subtle)]">
                <p className="text-xs font-mono text-[var(--muted)]">Location</p>
                <p className="font-semibold text-[var(--foreground)]">
                  Kathmandu, Nepal (UTC+5:45)
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href="https://github.com/raveen11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-border)] text-xs font-semibold text-[var(--foreground)] transition-colors"
                >
                  <IconGithub className="w-4 h-4" />
                  github.com/raveen11
                  <IconArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                </a>

                <a
                  href="https://linkedin.com/in/raveen11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-border)] text-xs font-semibold text-[var(--foreground)] transition-colors"
                >
                  <IconLinkedin className="w-4 h-4" />
                  linkedin.com/in/raveen11
                  <IconArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                </a>
              </div>
            </div>
          </div>

          {/* Direct Email Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="card-elevated rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-lg font-bold text-[var(--foreground)]">
                  Send a Direct Message
                </h3>
                <p className="text-sm text-[var(--muted)] mt-1">
                  Select a topic and compose an email directly to {EMAIL}.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {TOPICS.map((item) => {
                  const selected = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        selected
                          ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]"
                          : "bg-[var(--surface)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[var(--foreground)]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-dark)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[var(--foreground)]">
                    Your Email
                  </span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-dark)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[var(--foreground)]">
                  Message
                </span>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, architecture challenge, or collaboration..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-dark)] focus:outline-none focus:border-[var(--accent)] resize-y"
                />
              </label>

              {statusMessage && (
                <p className="text-xs text-[var(--accent)] font-semibold">
                  {statusMessage}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="text-xs text-[var(--muted)]">
                  Opens your mail client pre-addressed to {EMAIL}.
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <IconMail className="w-4 h-4" />
                  Compose Email
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
