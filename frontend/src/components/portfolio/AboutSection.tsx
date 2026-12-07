import { IconCode, IconZap, IconServer, IconSparkles } from "./Icons";

export default function AboutSection() {
  const highlights = [
    {
      icon: <IconCode className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      accentBorder: "hover:border-sky-500/40",
      iconBg: "bg-sky-500/10 border-sky-500/25",
      title: "Frontend Architecture",
      desc: "Architecting performant React and Next.js applications with clean state management, modular component systems, and strict TypeScript types.",
    },
    {
      icon: <IconZap className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      accentBorder: "hover:border-amber-500/40",
      iconBg: "bg-amber-500/10 border-amber-500/25",
      title: "Realtime & Multiplayer",
      desc: "Building low-latency WebSocket protocols, state synchronization engines, presence awareness, and collaborative canvases.",
    },
    {
      icon: <IconServer className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      accentBorder: "hover:border-emerald-500/40",
      iconBg: "bg-emerald-500/10 border-emerald-500/25",
      title: "Full-Stack & Systems",
      desc: "Engineering Node.js backends, PostgreSQL data models with Prisma, RESTful APIs, and distributed database synchronization.",
    },
    {
      icon: <IconSparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      accentBorder: "hover:border-purple-500/40",
      iconBg: "bg-purple-500/10 border-purple-500/25",
      title: "AI Workflows & RAG",
      desc: "Integrating LLM embeddings, vector search, document ingestion, and context retrieval pipelines into practical developer tools.",
    },
  ];

  return (
    <section id="about" className="py-20 border-t border-[var(--border)] relative">
      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Section Header & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
              <span>01.</span>
              <span>Overview</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
              About Me
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              Engineering web experiences that balance interface precision with reliable backend systems.
            </p>
            <div className="pt-2">
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] space-y-1.5">
                <div className="text-xs font-mono text-[var(--accent)] uppercase tracking-wider">
                  Current Focus
                </div>
                <div className="text-sm font-semibold text-[var(--foreground)]">
                  Realtime Systems • Multi-Tenant SaaS • AI Tooling
                </div>
              </div>
            </div>
          </div>

          {/* Body Narrative & Focus Cards */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4 text-base text-[var(--muted)] leading-relaxed">
              <p>
                I am a Frontend and Full-Stack Engineer with deep experience building scalable, interactive
                web applications. As a Software Engineer and Frontend Team Lead at Treeleaf Technologies,
                I have spent the past several years leading frontend architectures, designing design systems,
                and deploying mission-critical platforms in production.
              </p>
              <p>
                My core expertise is rooted in{" "}
                <strong className="text-[var(--foreground)] font-semibold">
                  React, Next.js, and TypeScript
                </strong>
                , with a continuous drive toward deeper backend systems, distributed architectures, and developer tooling.
                I enjoy tackling hard engineering challenges like multiplayer state synchronization, collaborative canvas rendering,
                and realtime communication over WebSockets.
              </p>
              <p>
                Currently, I am exploring the intersection of modern full-stack web engineering,{" "}
                <strong className="text-[var(--foreground)] font-semibold">
                  AI/RAG retrieval pipelines
                </strong>
                , and high-throughput backend services in Node.js and PostgreSQL.
              </p>
            </div>

            {/* Core Capability Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className={`p-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] ${item.accentBorder} hover:bg-[var(--card-hover)] transition-all shadow-sm`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-xl border ${item.iconBg}`}>
                      {item.icon}
                    </div>
                    <h3 className="text-base font-bold text-[var(--foreground)]">{item.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
