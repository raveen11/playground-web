import Link from "next/link";
import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import EngineeringSection from "@/components/portfolio/EngineeringSection";
import EngineeringLabs from "@/components/portfolio/EngineeringLabs";
import SystemHighlights from "@/components/portfolio/SystemHighlights";
import { IconZap } from "@/components/portfolio/Icons";

export const metadata = {
  title: "Engineering & Architecture — Raveen Neupane",
  description:
    "In-depth technical architecture, realtime WebSocket multiplexing protocols, and full-stack systems engineering by Raveen Neupane.",
};

export default function EngineeringPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />

      <main className="pt-32 pb-20">
        <div className="portfolio-container space-y-12">
          {/* Header */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
              <span>Technical Documentation</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--foreground)]">
              Engineering Architecture &amp; Systems Design
            </h1>
            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              A comprehensive breakdown of how Playground Web multiplexes real-time data, manages
              multi-tenant relational schemas, and executes RAG vector retrieval pipelines.
            </p>
          </div>
        </div>

        {/* Architecture Visualizer & Principles */}
        <EngineeringSection />

        {/* Labs */}
        <EngineeringLabs />

        {/* System Highlights */}
        <SystemHighlights />

        {/* Call to action */}
        <div className="portfolio-container pt-12">
          <div className="p-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-black/10">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[var(--foreground)]">
                Ready to test the architecture live?
              </h2>
              <p className="text-sm text-[var(--muted)]">
                Sign in and launch the collaborative workspace to observe WebSocket multiplexing in real time.
              </p>
            </div>

            <Link
              href="/playground"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 hover:from-sky-500 hover:to-indigo-500 dark:hover:from-sky-400 dark:hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-sky-600/20 transition-all shrink-0 whitespace-nowrap"
            >
              <IconZap className="w-4 h-4" />
              <span>Launch Playground Workspace</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
