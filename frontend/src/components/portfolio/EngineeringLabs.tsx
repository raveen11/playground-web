import { IconZap, IconTerminal, IconSparkles, IconLayers } from "./Icons";

export default function EngineeringLabs() {
  const experiments = [
    {
      name: "WebSocket Room Multiplexing Lab",
      status: "Exploration Complete",
      tag: "Realtime Protocol",
      explored:
        "Multiplexing board cards, chat messages, typing status, and paper document diffs through one persistent client WebSocket rather than separate socket instances.",
      tech: "Node.js ws, Custom Event Router, Zod schemas",
      learned:
        "Significantly reduced TCP handshake overhead, eliminated connection thrashing on page navigation, and simplified client lifecycle cleanup to a single disconnect listener.",
      icon: <IconZap className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
    },
    {
      name: "RAG Chunking & Semantic Context Lab",
      status: "Iterating",
      tag: "AI / Vector Search",
      explored:
        "Evaluating fixed-size character chunking vs markdown-aware heading boundaries when generating embeddings for technical software documentation.",
      tech: "OpenAI Embeddings, Postgres pgvector, Cosine Distance",
      learned:
        "Heading-aware semantic boundaries retain significantly higher answer accuracy for multi-step technical instructions compared to naive 500-token chunk splits.",
      icon: <IconSparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    },
    {
      name: "Monaco React Flow State Sync Lab",
      status: "In Production",
      tag: "Canvas Engineering",
      explored:
        "Embedding full Monaco Editor instances inside draggable React Flow nodes while maintaining 60fps canvas zooming, panning, and multiplayer typing broadcasts.",
      tech: "React Flow, @monaco-editor/react, Debounced WS Diffs",
      learned:
        "Isolated Monaco rendering inside memoized custom node containers and debounced non-critical cursor position updates to avoid canvas layout thrashing.",
      icon: <IconLayers className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
    },
    {
      name: "File System API & Directory AST Lab",
      status: "Exploration Complete",
      tag: "Browser APIs",
      explored:
        "Using the browser's Native File System Access API to recursively scan directory handles and construct abstract syntax tree node representations.",
      tech: "Web File System Access API, Recursive Async Traversers",
      learned:
        "Yielding the main thread during deep folder traversal is essential to prevent UI freezing on codebases with over 2,000 files.",
      icon: <IconTerminal className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
    },
  ];

  return (
    <section id="labs" className="py-20 border-t border-[var(--border)] relative">
      <div className="portfolio-container">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
            <span>07.</span>
            <span>R&amp;D &amp; Experiments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
            Engineering Labs
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Targeted experiments exploring protocol limits, browser APIs, vector retrieval, and interface architectures.
          </p>
        </div>

        {/* Experiments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiments.map((exp) => (
            <div
              key={exp.name}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7 space-y-4 hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-all shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--foreground)]">
                      {exp.name}
                    </h3>
                    <div className="text-[11px] font-mono text-[var(--muted-dark)]">
                      {exp.tag}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] whitespace-nowrap">
                  {exp.status}
                </span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <span className="font-mono font-semibold text-[var(--foreground)]">What I Explored: </span>
                  <span className="text-[var(--muted)] leading-relaxed">{exp.explored}</span>
                </div>

                <div className="pt-1">
                  <span className="font-mono font-semibold text-[var(--accent)]">Tech: </span>
                  <span className="font-mono text-xs text-[var(--muted)]">{exp.tech}</span>
                </div>

                <div className="pt-3 border-t border-[var(--border)]">
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">What I Learned: </span>
                  <span className="text-[var(--muted)] leading-relaxed">{exp.learned}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
