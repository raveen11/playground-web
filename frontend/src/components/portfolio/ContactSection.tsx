"use client";

import { useState } from "react";
import {
  IconMail,
  IconGithub,
  IconLinkedin,
  IconArrowUpRight,
  IconCheck,
} from "./Icons";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState("Engineering Role");
  const [message, setMessage] = useState("");
  const [pitchCopied, setPitchCopied] = useState(false);
  const email = "raveen.neupane11@gmail.com";

  const topics = [
    "Engineering Role",
    "Frontend Architecture",
    "Realtime / AI Collaboration",
    "Technical Advisory",
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedSubject = encodeURIComponent(`[Portfolio Inquiry] ${topic}`);
  const formattedBody = encodeURIComponent(
    message.trim() ||
      `Hi Raveen,\n\nI visited your portfolio and would love to connect regarding ${topic}.\n`,
  );

  const handleCopyInquiry = () => {
    const text = `To: ${email}\nSubject: [Portfolio Inquiry] ${topic}\n\n${
      message.trim() || `Hi Raveen, I'd love to discuss ${topic}.`
    }`;
    navigator.clipboard.writeText(text);
    setPitchCopied(true);
    setTimeout(() => setPitchCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 border-t border-[var(--border)] relative bg-[var(--surface)]">
      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
              <span>10.</span>
              <span>Get In Touch</span>
            </div>

            <h2 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-[var(--foreground)]">
              Let&apos;s build something remarkable.
            </h2>

            <p className="text-base text-[var(--muted)] leading-relaxed max-w-xl">
              I am always open to impactful engineering leadership opportunities, full-stack product roles,
              distributed architecture discussions, and collaborative developer tooling projects.
            </p>

            {/* Full-Sized Matching Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href={`mailto:${email}`}
                className="w-full sm:w-auto min-w-[220px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 hover:from-sky-500 hover:to-indigo-500 dark:hover:from-sky-400 dark:hover:to-indigo-400 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-600/20 whitespace-nowrap"
              >
                <IconMail className="w-4 h-4" />
                <span>Send Direct Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto min-w-[220px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)] hover:bg-[var(--card-hover)] text-sm font-semibold text-[var(--foreground)] transition-all whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <IconCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400">Copied {email}</span>
                  </>
                ) : (
                  <span>Copy {email}</span>
                )}
              </button>
            </div>

            {/* Social Links List */}
            <div className="pt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/raveen11"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm font-mono text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent-border)] transition-colors"
              >
                <IconGithub className="w-4 h-4" />
                <span>GitHub</span>
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://linkedin.com/in/raveen-neupane"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-sm font-mono text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent-border)] transition-colors"
              >
                <IconLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Quick Inquiry Composer */}
          <div className="lg:col-span-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 shadow-xl shadow-black/10 space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                Quick Inquiry Composer
              </div>
              <h3 className="text-lg font-bold text-[var(--foreground)]">
                Draft a message in seconds
              </h3>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono text-[var(--muted)]">Select Topic</div>
              <div className="flex flex-wrap gap-2">
                {topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition-all ${
                      topic === item
                        ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--background)] text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="quick-inquiry-note"
                className="block text-xs font-mono text-[var(--muted)]"
              >
                Your Note
              </label>
              <textarea
                id="quick-inquiry-note"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Tell me about your team, project, or ${topic.toLowerCase()}...`}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-dark)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={`mailto:${email}?subject=${formattedSubject}&body=${formattedBody}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <IconMail className="w-4 h-4" />
                <span>Open in Email Client</span>
              </a>
              <button
                type="button"
                onClick={handleCopyInquiry}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)] text-sm font-semibold text-[var(--foreground)] transition-colors whitespace-nowrap"
              >
                {pitchCopied ? (
                  <>
                    <IconCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400">Draft Copied!</span>
                  </>
                ) : (
                  <span>Copy Formatted Draft</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
