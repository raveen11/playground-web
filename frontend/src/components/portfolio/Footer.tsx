import Link from "next/link";
import { IconGithub, IconLinkedin, IconMail, IconArrowUpRight } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]/50 py-14 text-xs text-[var(--muted)]">
      <div className="portfolio-container space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-2 text-base font-bold text-[var(--foreground)] tracking-tight">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Raveen Neupane</span>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
              Frontend &amp; Full-Stack Engineer building collaborative web tools, realtime WebSocket architectures, and AI-powered developer workflows.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://github.com/raveen11"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)] text-[var(--foreground)] transition-colors"
              >
                <IconGithub className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/raveen-neupane"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)] text-[var(--foreground)] transition-colors"
              >
                <IconLinkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:raveen.neupane11@gmail.com"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)] text-[var(--foreground)] transition-colors"
              >
                <IconMail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Portfolio Routes */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Portfolio
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[var(--accent)] transition-colors">
                  About &amp; Experience
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[var(--accent)] transition-colors">
                  Projects &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/engineering" className="hover:text-[var(--accent)] transition-colors">
                  Engineering Architecture
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--accent)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Workspace Routes */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Live Workspace
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/playground/kanban" className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
                  <span>Kanban Playground</span>
                  <IconArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link href="/playground/whiteboard" className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
                  <span>Code Canvas</span>
                  <IconArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link href="/playground/document" className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
                  <span>RAG Document Search</span>
                  <IconArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link href="/playground/paper" className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
                  <span>Paper Doc</span>
                  <IconArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link href="/login" className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
                  <span>Sign in / Workspace Auth</span>
                  <IconArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[var(--muted-dark)]">
          <div>
            Software Engineer &amp; Frontend Team Lead • Treeleaf Technologies
          </div>
          <div>
            © {currentYear} Raveen Neupane. Built with Next.js 15, TypeScript &amp; Tailwind CSS.
          </div>
        </div>
      </div>
    </footer>
  );
}
