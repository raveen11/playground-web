"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  IconGithub,
  IconLinkedin,
  IconFileText,
  IconMenu,
  IconX,
  IconSun,
  IconMoon,
  IconArrowUpRight,
  IconZap,
} from "./Icons";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    setIsLightMode(document.documentElement.classList.contains("light-theme"));
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isLightMode;
    setIsLightMode(next);
    if (next) {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light-theme");
    } else {
      document.documentElement.classList.remove("light-theme");
      document.documentElement.classList.add("dark");
    }
  };

  const navLinks = [
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#work" },
    { label: "Projects", href: "/#projects" },
    { label: "Engineering", href: "/#engineering" },
    { label: "Playground", href: "/#playground" },
    { label: "Stack", href: "/#tech-stack" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--background)]/90 backdrop-blur-xl border-b border-[var(--border)] py-3 shadow-lg shadow-black/10"
          : "bg-[var(--background)]/50 backdrop-blur-md py-4 border-b border-transparent"
      }`}
    >
      <div className="portfolio-container flex items-center justify-between gap-4">
        {/* Brand / Name */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--foreground)] hover:opacity-90 transition-opacity shrink-0 whitespace-nowrap"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="font-mono text-xs text-[var(--accent)] hidden sm:inline">~/</span>
          <span className="text-base font-bold">Raveen Neupane</span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-1 text-xs font-medium text-[var(--muted)] bg-[var(--card)]/80 px-2.5 py-1.5 rounded-full border border-[var(--border)] shadow-sm">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full hover:text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions & Social Links */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href="https://github.com/raveen11"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] border border-transparent hover:border-[var(--border)] transition-all"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <IconGithub className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/raveen-neupane"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] border border-transparent hover:border-[var(--border)] transition-all"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <IconLinkedin className="w-4 h-4" />
          </a>
          <Link
            href="/#contact"
            className="hidden 2xl:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--card)] transition-colors whitespace-nowrap shrink-0"
          >
            <IconFileText className="w-3.5 h-3.5 text-[var(--muted)]" />
            <span>Resume</span>
          </Link>
          <Link
            href="/playground"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 hover:from-sky-500 hover:to-indigo-500 dark:hover:from-sky-400 dark:hover:to-indigo-400 text-white shadow-md shadow-sky-600/20 transition-all whitespace-nowrap shrink-0"
          >
            <IconZap className="w-3.5 h-3.5" />
            <span>Open Playground</span>
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-semibold border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--accent)] hover:bg-[var(--card-hover)] transition-colors whitespace-nowrap shrink-0"
          >
            Sign in
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 rounded-xl text-[var(--muted)] hover:text-[var(--foreground)] bg-[var(--card)] hover:bg-[var(--card-hover)] border border-[var(--border)] transition-all shrink-0"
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
            className="p-2.5 rounded-xl text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)] bg-[var(--card)]"
            aria-label="Toggle Theme"
          >
            {isLightMode ? <IconMoon className="w-4 h-4" /> : <IconSun className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)] bg-[var(--card)]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-xl px-5 py-5 space-y-4 shadow-2xl">
          <nav className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-medium rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-[var(--border)] grid grid-cols-2 gap-3">
            <Link
              href="/playground"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 text-white font-semibold text-sm hover:opacity-95 transition-opacity"
            >
              <IconZap className="w-4 h-4" />
              <span>Playground</span>
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] font-semibold text-sm hover:bg-[var(--card-hover)] transition-colors"
            >
              <span>Sign in</span>
              <IconArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 pt-2 text-xs text-[var(--muted)]">
            <a
              href="https://github.com/raveen11"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] flex items-center gap-1.5"
            >
              <IconGithub className="w-4 h-4" /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/raveen-neupane"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] flex items-center gap-1.5"
            >
              <IconLinkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
