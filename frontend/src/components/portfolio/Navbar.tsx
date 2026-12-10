"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";
import {
  IconGithub,
  IconLinkedin,
  IconMenu,
  IconX,
  IconSun,
  IconMoon,
  IconArrowUpRight,
} from "./Icons";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Demos", href: "/#playground" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLight: isLightMode, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-[var(--background)]/92 backdrop-blur-md border-b border-[var(--border)] py-3 shadow-sm"
          : "bg-[var(--background)]/80 backdrop-blur-sm py-4 border-b border-[var(--border-subtle)]"
      }`}
    >
      <div className="portfolio-container flex items-center justify-between gap-4">
        {/* Personal Monogram & Name */}
        <Link
          href="/"
          className="flex items-center gap-3 text-[var(--foreground)] hover:opacity-90 transition-opacity shrink-0 whitespace-nowrap"
        >
          <span className="w-8 h-8 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-mono text-xs font-bold flex items-center justify-center tracking-tight shadow-sm">
            RN
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight">Rabin Neupane</span>
            <span className="hidden sm:block text-[11px] font-medium text-[var(--muted)]">
              Cloud / Frontend Engineer
            </span>
          </div>
        </Link>

        {/* Centered Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-xs font-medium text-[var(--muted)]"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions & Social Links */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <a
            href="https://github.com/raveen11"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] border border-transparent hover:border-[var(--border)] transition-colors"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <IconGithub className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/raveen11"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] border border-transparent hover:border-[var(--border)] transition-colors"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <IconLinkedin className="w-4 h-4" />
          </a>
          <Link
            href="/playground"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-secondary)] text-white shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <span>Workspace</span>
            <IconArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors whitespace-nowrap shrink-0"
          >
            Sign in
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] bg-[var(--card)] hover:bg-[var(--surface)] border border-[var(--border)] transition-colors shrink-0"
            aria-label="Toggle Theme"
            title={isLightMode ? "Switch to dark mode" : "Switch to light mode"}
          >
            {isLightMode ? <IconMoon className="w-4 h-4" /> : <IconSun className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Hamburger & Theme */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)] bg-[var(--card)]"
            aria-label="Toggle Theme"
          >
            {isLightMode ? <IconMoon className="w-4 h-4" /> : <IconSun className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)] bg-[var(--card)]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-b border-[var(--border)] bg-[var(--background)] px-5 py-4 space-y-4 shadow-lg">
          <nav className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 text-sm font-medium rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-[var(--border)] grid grid-cols-2 gap-2.5">
            <Link
              href="/playground"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[var(--accent)] text-white font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <span>Workspace</span>
              <IconArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] font-semibold text-sm hover:bg-[var(--surface)] transition-colors"
            >
              Sign in
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 pt-1 text-xs text-[var(--muted)]">
            <a
              href="https://github.com/raveen11"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--foreground)]"
            >
              <IconGithub className="w-4 h-4" /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/raveen11"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[var(--foreground)]"
            >
              <IconLinkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
