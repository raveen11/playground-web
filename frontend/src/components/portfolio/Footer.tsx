import Link from "next/link";
import { IconGithub, IconLinkedin, IconMail } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-12 text-xs text-[var(--muted)]">
      <div className="portfolio-container space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-mono text-[11px] font-bold flex items-center justify-center">
                RN
              </span>
              <span className="text-base font-bold text-[var(--foreground)] tracking-tight">
                Rabin Neupane
              </span>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
              Cloud / Frontend Engineer at Ekbana Solutions. Previously Frontend Team Lead at Treeleaf Technologies. Based in Kathmandu, Nepal.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://github.com/raveen11"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-border)] text-[var(--foreground)] transition-colors"
              >
                <IconGithub className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/raveen11"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-border)] text-[var(--foreground)] transition-colors"
              >
                <IconLinkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:neupane.rabin11@gmail.com"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-border)] text-[var(--foreground)] transition-colors"
              >
                <IconMail className="w-3.5 h-3.5" />
                <span>neupane.rabin11@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-xs uppercase tracking-wider text-[var(--foreground)]">
              Portfolio
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[var(--foreground)] transition-colors">
                  About &amp; Background
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-[var(--foreground)] transition-colors">
                  Work Experience
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[var(--foreground)] transition-colors">
                  Production Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--foreground)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-xs uppercase tracking-wider text-[var(--foreground)]">
              Live Workspace
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/playground/kanban" className="hover:text-[var(--foreground)] transition-colors">
                  Kanban Board
                </Link>
              </li>
              <li>
                <Link href="/playground/chat" className="hover:text-[var(--foreground)] transition-colors">
                  Team Chat
                </Link>
              </li>
              <li>
                <Link href="/playground/paper" className="hover:text-[var(--foreground)] transition-colors">
                  Paper Editor
                </Link>
              </li>
              <li>
                <Link href="/playground/whiteboard" className="hover:text-[var(--foreground)] transition-colors">
                  Code Canvas
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--muted-dark)]">
          <div>Kathmandu, Nepal &middot; +977 9842510254</div>
          <div>&copy; {currentYear} Rabin Neupane</div>
        </div>
      </div>
    </footer>
  );
}
