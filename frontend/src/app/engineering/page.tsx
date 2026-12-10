import Link from "next/link";
import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import EngineeringSection from "@/components/portfolio/EngineeringSection";
import TechStackSection from "@/components/portfolio/TechStackSection";
import PlaygroundSection from "@/components/portfolio/PlaygroundSection";
import { IconArrowRight } from "@/components/portfolio/Icons";

export const metadata = {
  title: "Engineering & Architecture — Rabin Neupane",
  description:
    "Frontend architecture, real-time MQTT/Protobuf/WebRTC messaging, microfrontends, and full-stack workspace engineering by Rabin Neupane.",
};

export default function EngineeringPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />

      <main className="pt-28 pb-20">
        <div className="portfolio-container space-y-6 pb-10">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
              Technical Architecture
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
              Systems &amp; Frontend Engineering
            </h1>
            <p className="text-base text-[var(--muted)] leading-relaxed">
              Practical architecture notes covering real-time collaboration protocols, build migrations, microfrontend patterns, and the runnable interactive workspace hosted alongside this portfolio.
            </p>
          </div>
        </div>

        <EngineeringSection />
        <TechStackSection />
        <PlaygroundSection />

        <div className="portfolio-container pt-12">
          <div className="p-6 sm:p-8 rounded-xl border border-[var(--border)] bg-[var(--card)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-[var(--foreground)]">
                Explore the Interactive Workspace
              </h2>
              <p className="text-sm text-[var(--muted)]">
                Sign in to launch the Kanban board, team chat, paper editor, whiteboard, and GitHub repository inspector.
              </p>
            </div>

            <Link
              href="/playground"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:opacity-90 text-white font-semibold text-sm transition-opacity shrink-0 whitespace-nowrap"
            >
              <span>Open Playground</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
