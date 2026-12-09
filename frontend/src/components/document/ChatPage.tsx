"use client";

import {
  Children,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { API_BASE_URL } from "@/lib/config";

type Source = {
  id: number | string;
  documentId?: number;
  chunkIndex?: number;
  content: string;
  distance: number;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  failed?: boolean;
};

type DocumentRef = {
  id: number;
  name: string;
};

type ChatPageProps = {
  /** Used to show real document names on citations. */
  documents?: DocumentRef[];
};

const CHAT_ENDPOINT = `${API_BASE_URL}/chat`;

const EYEBROW =
  "font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-dark)]";

const RAW_CITATION =
  /(?<!\w)\[\s*(?:sources?|src|doc(?:ument)?)?\s*#?\s*(\d{1,2})\s*\]/gi;

const MARKER_SPLIT = /⟦(\d{1,2})⟧/;

function markCitations(text: string, sourceCount: number) {
  if (sourceCount === 0) return text;

  return text.replace(RAW_CITATION, (whole, digits: string) => {
    const n = Number(digits);
    return n >= 1 && n <= sourceCount ? `⟦${n}⟧` : whole;
  });
}

function unmarkCitations(node: ReactNode): ReactNode {
  return Children.map(node, (child) =>
    typeof child === "string"
      ? child.replace(/⟦(\d{1,2})⟧/g, "[$1]")
      : child,
  );
}

function matchOf(distance: number) {
  if (!Number.isFinite(distance)) return 0;
  return Math.max(0, Math.min(1, 1 - distance));
}

function CitationChip({
  n,
  active,
  onSelect,
}: {
  n: number;
  active: boolean;
  onSelect: (index: number) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(n - 1)}
      aria-label={`Show source ${n}`}
      className={`mx-0.5 inline-flex h-[18px] min-w-[18px] -translate-y-[1px] items-center justify-center rounded border px-1 align-middle font-mono text-[10px] font-semibold leading-none transition-colors motion-reduce:transition-none ${
        active
          ? "border-[var(--accent)] bg-[var(--accent)] text-white"
          : "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
      }`}
    >
      {n}
    </button>
  );
}

function withCitations(
  node: ReactNode,
  activeIndex: number | null,
  onSelect: (index: number) => void,
): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child !== "string" || !child.includes("⟦")) return child;

    return child.split(MARKER_SPLIT).map((part, i) => {
      if (i % 2 === 0) return part;

      const n = Number(part);

      return (
        <CitationChip
          key={`cite-${i}-${n}`}
          n={n}
          active={activeIndex === n - 1}
          onSelect={onSelect}
        />
      );
    });
  });
}

function buildMarkdownComponents(
  activeIndex: number | null,
  onSelect: (index: number) => void,
): Components {
  const cite = (node: ReactNode) => withCitations(node, activeIndex, onSelect);

  return {
    p: ({ children }) => <p className="mb-3 last:mb-0">{cite(children)}</p>,
    ul: ({ children }) => (
      <ul className="mb-3 list-disc space-y-1.5 pl-5 last:mb-0">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="mb-3 list-decimal space-y-1.5 pl-5 last:mb-0">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="leading-relaxed">{cite(children)}</li>
    ),
    h1: ({ children }) => (
      <h1 className="mb-2 mt-1 text-sm font-semibold uppercase tracking-wide last:mb-0">
        {cite(children)}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-2 mt-1 text-sm font-semibold uppercase tracking-wide last:mb-0">
        {cite(children)}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-1 mt-1 text-sm font-semibold last:mb-0">
        {cite(children)}
      </h3>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold">{cite(children)}</strong>
    ),
    em: ({ children }) => <em className="italic">{cite(children)}</em>,
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="font-medium text-[var(--accent)] underline underline-offset-2"
      >
        {children}
      </a>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mb-3 border-l-2 border-[var(--border)] pl-3 text-[var(--muted)] last:mb-0">
        {cite(children)}
      </blockquote>
    ),
    hr: () => <hr className="my-3 border-[var(--border)]" />,
    code: ({ className, children }) => {
      const isBlock = /language-/.test(className ?? "");

      if (isBlock) {
        return <code className={className}>{unmarkCitations(children)}</code>;
      }

      return (
        <code className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[0.85em]">
          {unmarkCitations(children)}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre className="mb-3 overflow-x-auto rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)] p-3 font-mono text-xs leading-relaxed text-[var(--code-fg)] last:mb-0">
        {children}
      </pre>
    ),
    table: ({ children }) => (
      <div className="mb-3 overflow-x-auto last:mb-0">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide">
        {cite(children)}
      </th>
    ),
    td: ({ children }) => (
      <td className="border border-[var(--border)] px-2.5 py-1.5">
        {cite(children)}
      </td>
    ),
  };
}

function MatchBar({ match }: { match: number }) {
  const segments = 8;
  const filled = Math.round(match * segments);

  return (
    <span className="flex items-center gap-[2px]" aria-hidden="true">
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          className={`h-2.5 w-[3px] rounded-[1px] ${
            i < filled ? "bg-[var(--accent)]" : "bg-[var(--border)]"
          }`}
        />
      ))}
    </span>
  );
}

function SourceRow({
  index,
  source,
  documentName,
  expanded,
  highlighted,
  onToggle,
}: {
  index: number;
  source: Source;
  documentName: string;
  expanded: boolean;
  highlighted: boolean;
  onToggle: (index: number) => void;
}) {
  const match = matchOf(source.distance);

  return (
    <li
      className={`rounded-xl border transition-colors motion-reduce:transition-none ${
        highlighted
          ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
          : "border-transparent"
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(index)}
        aria-expanded={expanded}
        className="flex w-full items-center gap-2.5 px-2.5 py-2 text-left"
      >
        <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1 font-mono text-[10px] font-semibold leading-none text-[var(--accent)]">
          {index + 1}
        </span>

        <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-[var(--foreground)]">
          {documentName}
          {typeof source.chunkIndex === "number" && (
            <span className="text-[var(--muted)]">
              {" "}
              · chunk {source.chunkIndex}
            </span>
          )}
        </span>

        <MatchBar match={match} />

        <span className="w-9 shrink-0 text-right font-mono text-[10px] tabular-nums text-[var(--muted)]">
          {Math.round(match * 100)}%
        </span>

        <span
          className={`shrink-0 font-mono text-[9px] text-[var(--muted)] transition-transform motion-reduce:transition-none ${
            expanded ? "rotate-90" : ""
          }`}
          aria-hidden="true"
        >
          ▶
        </span>
      </button>

      {expanded && (
        <div className="px-2.5 pb-2.5">
          <p className={`${EYEBROW} mb-1.5`}>
            Retrieved passage · distance {source.distance.toFixed(3)}
          </p>

          <div className="max-h-40 overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 font-serif text-xs leading-relaxed text-[var(--muted)]">
            <p className="whitespace-pre-wrap">{source.content}</p>
          </div>
        </div>
      )}
    </li>
  );
}

function AnswerSlip({
  message,
  documents,
}: {
  message: Message;
  documents?: DocumentRef[];
}) {
  const sources = message.sources ?? [];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    setActiveIndex(index);
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  function selectFromCitation(index: number) {
    setActiveIndex(index);
    setExpanded((prev) => new Set(prev).add(index));
  }

  const markdownComponents = useMemo(
    () => buildMarkdownComponents(activeIndex, selectFromCitation),
    [activeIndex],
  );

  const marked = useMemo(
    () => markCitations(message.content, sources.length),
    [message.content, sources.length],
  );

  function nameFor(source: Source) {
    const found = documents?.find((d) => d.id === source.documentId);
    if (found) return found.name;
    return source.documentId ? `Document ${source.documentId}` : "Document";
  }

  return (
    <article className="space-y-1.5">
      <header className="flex items-baseline justify-between gap-3">
        <span className={EYEBROW}>
          {message.failed ? "Unfulfilled" : "Answer"}
        </span>

        {sources.length > 0 && (
          <span className={EYEBROW}>
            {sources.length} {sources.length === 1 ? "source" : "sources"}
          </span>
        )}
      </header>

      <div
        className={`rounded-xl border px-4 py-3.5 ${
          message.failed
            ? "border-rose-500/30 bg-rose-500/10"
            : "border-[var(--border)] bg-[var(--surface)]"
        }`}
      >
        {message.failed ? (
          <p className="text-xs sm:text-sm leading-relaxed text-rose-700 dark:text-rose-200">
            {message.content}
          </p>
        ) : (
          <div className="font-serif text-sm leading-relaxed text-[var(--foreground)]">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={markdownComponents}
            >
              {marked}
            </ReactMarkdown>
          </div>
        )}

        {sources.length > 0 && (
          <div className="mt-3.5 border-t border-[var(--border)] pt-2.5">
            <p className={`${EYEBROW} mb-1 px-2`}>Cited from</p>

            <ul>
              {sources.map((source, index) => (
                <SourceRow
                  key={`${source.id}-${index}`}
                  index={index}
                  source={source}
                  documentName={nameFor(source)}
                  expanded={expanded.has(index)}
                  highlighted={activeIndex === index}
                  onToggle={toggle}
                />
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

function RequestBlock({ content }: { content: string }) {
  return (
    <article className="space-y-1.5">
      <p className={EYEBROW}>Asked</p>
      <p className="border-l-2 border-[var(--accent)] pl-3 text-sm font-medium leading-relaxed text-[var(--foreground)]">
        <span className="whitespace-pre-wrap">{content}</span>
      </p>
    </article>
  );
}

function ConsultingSlip() {
  return (
    <article className="space-y-1.5">
      <p className={EYEBROW}>Consulting</p>
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5">
        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-[var(--accent)]" />
        </div>
        <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
          Searching the indexed passages
        </p>
      </div>
    </article>
  );
}

function EmptyDesk() {
  return (
    <div className="m-auto max-w-sm px-6 text-center">
      <p className={`${EYEBROW} mb-3`}>Reference Desk</p>
      <h3 className="font-serif text-xl leading-snug text-[var(--foreground)]">
        Ask about your documents
      </h3>
      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
        Every answer cites the retrieved pgvector passages it came from, so you can verify against the source.
      </p>
    </div>
  );
}

export default function ChatPage({ documents }: ChatPageProps) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    log.scrollTo({
      top: log.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, loading]);

  async function ask(trimmedQuestion: string) {
    setLoading(true);

    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ question: trimmedQuestion }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ?? `The desk returned status ${response.status}.`,
        );
      }

      if (typeof data?.answer !== "string") {
        throw new Error("The desk returned a response that couldn't be read.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
          sources: Array.isArray(data.sources) ? data.sources : [],
        },
      ]);
    } catch (error) {
      console.error(error);

      const reason =
        error instanceof TypeError
          ? "Couldn't reach the AI desk. Check that the backend server is running, then ask again."
          : error instanceof Error
            ? error.message
            : "Something went wrong while answering.";

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reason, failed: true },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmedQuestion },
    ]);
    setQuestion("");

    if (inputRef.current) inputRef.current.style.height = "auto";

    await ask(trimmedQuestion);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  }

  const lastQuestion = [...messages]
    .reverse()
    .find((m) => m.role === "user")?.content;

  const canRetry =
    !loading && !!lastQuestion && messages.at(-1)?.failed === true;

  const documentCount = documents?.length ?? 0;

  return (
    <section className="flex h-[min(70vh,640px)] w-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-sm">
      <header className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4">
        <div>
          <p className={EYEBROW}>Reference desk</p>
          <h2 className="mt-0.5 text-base font-bold leading-tight text-[var(--foreground)]">
            Ask your documents
          </h2>
        </div>

        <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
          {documentCount} {documentCount === 1 ? "document" : "documents"} indexed
        </span>
      </header>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Questions and answers"
        className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-5"
      >
        {messages.length === 0 && !loading ? (
          <EmptyDesk />
        ) : (
          <div className="space-y-5">
            {messages.map((message, index) =>
              message.role === "user" ? (
                <RequestBlock key={index} content={message.content} />
              ) : (
                <AnswerSlip
                  key={index}
                  message={message}
                  documents={documents}
                />
              ),
            )}

            {loading && <ConsultingSlip />}

            {canRetry && (
              <button
                type="button"
                onClick={() => ask(lastQuestion)}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--card-hover)]"
              >
                Ask again
              </button>
            )}
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 border-t border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-3"
      >
        <label htmlFor="desk-question" className="sr-only">
          Ask about your documents
        </label>

        <textarea
          id="desk-question"
          ref={inputRef}
          rows={1}
          value={question}
          onChange={(e) => {
            setQuestion(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
          }}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder="Ask about your documents…"
          className="max-h-[120px] min-h-[38px] flex-1 resize-none rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none transition-colors focus:border-[var(--accent)] disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="flex h-[38px] shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 text-xs font-semibold text-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? "Asking…" : "Ask"}
          {!loading && (
            <span className="font-mono text-[11px] opacity-75" aria-hidden="true">
              ⏎
            </span>
          )}
        </button>
      </form>
    </section>
  );
}
