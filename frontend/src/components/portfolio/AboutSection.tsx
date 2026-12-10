"use client";

import {
  IconCode,
  IconCpu,
  IconLayers,
  IconNetwork,
} from "@/components/portfolio/Icons";

const CAPABILITIES = [
  {
    icon: IconNetwork,
    accentClass: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
    title: "Real-Time Messaging & WebRTC",
    summary:
      "Production event-driven messaging and live media systems engineered with MQTT, Google Protobuf payloads, WebRTC, and Janus call signaling.",
    tags: ["MQTT", "Google Protobuf", "WebRTC", "Janus Call"],
  },
  {
    icon: IconCpu,
    accentClass: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    title: "AI Agents & Workflow Builders",
    summary:
      "Visual workflow consoles, multi-step AI automation orchestrators, and embeddable AI chat plugins built for Flowcess.ai.",
    tags: ["Flowcess.ai", "AI Chat Plugin", "ReactJS", "TypeScript"],
  },
  {
    icon: IconCode,
    accentClass: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    title: "Collaborative Docs & Desktop",
    summary:
      "Google Docs-style Paper Editor, project management boards, and native cross-platform desktop clients shipped via ElectronJS and Tauri.",
    tags: ["Paper Editor", "ElectronJS", "Tauri", "Zustand"],
  },
  {
    icon: IconLayers,
    accentClass: "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    title: "Frontend & Cloud Architecture",
    summary:
      "Led frontend teams through Microfrontend Architecture adoption, Webpack/CRA-to-Vite build migrations, and cloud-backed web systems.",
    tags: ["Next.js", "Microfrontends", "Vite", "AWS / Docker"],
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="portfolio-container">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                About Me
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)] leading-snug">
                Building dependable, scalable software from component systems to cloud delivery.
              </h2>
            </div>

            <div className="card-elevated rounded-2xl p-6 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[var(--muted)]">
              <p>
                I&apos;m <strong className="text-[var(--foreground)] font-semibold">Rabin Neupane</strong>, a
                Cloud / Frontend Engineer based in Kathmandu, Nepal. Since June 2026, I have been working at{" "}
                <strong className="text-[var(--foreground)] font-semibold">Ekbana Solutions</strong>, architecting
                cloud-integrated frontend applications and dependable product workflows.
              </p>
              <p>
                Before joining Ekbana Solutions, I spent over four years at{" "}
                <strong className="text-[var(--foreground)] font-semibold">Treeleaf Technologies</strong> growing
                from Software Engineer I to Frontend Team Lead (ReactJS), where I led teams shipping AI workflow
                platforms, an embeddable AI chat plugin, real-time MQTT/Protobuf collaboration tools, a Google
                Docs-style Paper Editor, and ElectronJS / Tauri desktop software.
              </p>
              <p>
                Earlier roles at{" "}
                <strong className="text-[var(--foreground)] font-semibold">Asterdio Inc.</strong> and{" "}
                <strong className="text-[var(--foreground)] font-semibold">Skyward Nepal</strong> gave me a strong
                foundation in production SaaS, eCommerce storefronts, REST API integration, and browser performance
                tuning.
              </p>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)]">
                  BSc CSIT &middot; Tribhuwan University
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]">
                  Team Leadership &amp; Code Quality
                </span>
              </div>
            </div>
          </div>

          {/* Bento Capability Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card-elevated rounded-2xl p-6 flex flex-col justify-between gap-5 hover:-translate-y-0.5"
                >
                  <div className="space-y-3">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.accentClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--muted)]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
