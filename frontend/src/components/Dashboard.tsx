"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PresenceUser } from "@kanban/shared";

import Board from "@/components/board/Board";
import ChatPanel from "@/components/chat/ChatPanel";
import PaperDoc from "@/components/paper/PaperDoc";
import type { ChatMessage, WebSocketClient } from "@/websocket";
import { useRoomJoin } from "@/websocket/useRoomJoin";
import { api, type CompanyUser, type BoardData } from "@/lib/apiClient";

type Role = "viewer" | "editor" | "admin";

type User = {
  userId: string;
  name: string;
  role: Role;
  email?: string;
};

function mapAppUser(authUser: CompanyUser): User {
  return {
    userId: authUser.id,
    name: authUser.name,
    role:
      authUser.role === "company_admin" || authUser.role === "super_admin"
        ? "admin"
        : "editor",
    email: authUser.email,
  };
}

export default function Dashboard({
  wsClient,
  wsConnected,
  initialUser,
  mode = "kanban",
}: {
  wsClient: WebSocketClient | null;
  wsConnected: boolean;
  initialUser?: CompanyUser;
  mode?: "kanban" | "paper" | "chat";
}) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(
    initialUser ? mapAppUser(initialUser) : null,
  );
  const [presence, setPresence] = useState<PresenceUser[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [companyUsers, setCompanyUsers] = useState<CompanyUser[]>([]);
  const [boards, setBoards] = useState<BoardData[]>([]);
  const [activeBoardId, setActiveBoardId] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(!initialUser);

  // 1. Check if user is already authenticated with backend when not passed from AuthGuard
  useEffect(() => {
    if (initialUser) {
      setUser(mapAppUser(initialUser));
      setLoading(false);
      return;
    }

    const redirectPath = encodeURIComponent(`/playground/${mode}`);

    async function initUser() {
      try {
        const meRes = await api.auth.me();
        if (meRes?.user) {
          setUser(mapAppUser(meRes.user));
        } else {
          router.replace(`/login?redirect=${redirectPath}`);
        }
      } catch {
        router.replace(`/login?redirect=${redirectPath}`);
      } finally {
        setLoading(false);
      }
    }

    initUser();
  }, [initialUser, mode, router]);

  // 2. Load boards and company users from PostgreSQL once authenticated
  useEffect(() => {
    if (!user) return;

    async function loadData() {
      try {
        const boardList = await api.boards.list();
        setBoards(boardList);
        if (boardList.length > 0) {
          setActiveBoardId(boardList[0].id);
        }
      } catch (err) {
        console.error("Failed to load boards from PostgreSQL:", err);
      }

      if (mode === "kanban") {
        try {
          const users = await api.company.listUsers();
          setCompanyUsers(users);
        } catch {
          // Silently fail if user lacks permission
        }
      }
    }

    loadData();
  }, [user, mode]);

  // 3. Load chat messages from PostgreSQL when active board is chosen in chat/paper mode
  useEffect(() => {
    if (!user || !activeBoardId || mode === "kanban") return;
    api.chat
      .listMessages(activeBoardId)
      .then((msgs) => {
        setChatMessages(
          msgs.map((m) => ({
            id: m.id,
            userId: m.userId,
            name: m.name,
            color: "#64748b",
            text: m.text,
            sentAt: m.sentAt,
          })),
        );
      })
      .catch(() => setChatMessages([]));
  }, [user, activeBoardId, mode]);

  // One room join for the active board
  useRoomJoin(wsClient, wsConnected, user, activeBoardId);

  // Presence and error listeners
  useEffect(() => {
    if (!wsClient) return;

    const unsubs = [
      wsClient.on("presence:update", (msg) => setPresence(msg.users)),
      wsClient.on("error", (msg) =>
        setError(msg.message ?? "Something went wrong."),
      ),
    ];

    return () => unsubs.forEach((u) => u());
  }, [wsClient]);

  if (loading || !user) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-12 text-center text-sm text-[var(--muted)]">
        Initializing collaborative workspace...
      </div>
    );
  }

  const isKanbanMode = mode === "kanban";
  const isChatMode = mode === "chat";
  const isPaperMode = mode === "paper";

  const bannerMeta = isChatMode
    ? {
        eyebrow: "Team Chat",
        title: "Realtime Team Chat",
        description:
          "Communicate with your team in real time with persistent room history, typing indicators, and live presence.",
      }
    : isPaperMode
      ? {
          eyebrow: "Shared Paper Document",
          title: "Collaborative Paper Workspace",
          description:
            "Edit shared Markdown notes in real time alongside active room participants and team chat.",
        }
      : {
          eyebrow: "Collaborative Kanban",
          title: "Multiplayer Kanban Board",
          description:
            "Organize columns and tickets in real time with PostgreSQL persistence and WebSocket synchronization.",
        };

  return (
    <div className="space-y-6">
      {/* Collaborative Workspace Banner */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {bannerMeta.eyebrow}
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                PostgreSQL + WebSockets
              </span>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
              {bannerMeta.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
              {bannerMeta.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {boards.length > 0 ? (
              <select
                value={activeBoardId}
                onChange={(e) => setActiveBoardId(e.target.value)}
                aria-label="Select active board"
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              >
                {boards.map((b) => (
                  <option key={b.id} value={b.id}>
                    Board: {b.name}
                  </option>
                ))}
              </select>
            ) : null}

            {!isKanbanMode ? (
              <Link
                href="/playground/kanban"
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-colors"
              >
                Open Kanban Board
              </Link>
            ) : null}

            {!isChatMode ? (
              <Link
                href="/playground/chat"
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-colors"
              >
                Open Team Chat
              </Link>
            ) : null}

            {!isPaperMode ? (
              <Link
                href="/playground/paper"
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-colors"
              >
                Open Paper Doc
              </Link>
            ) : null}

            <div
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
                wsConnected
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  wsConnected ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              <span>{wsConnected ? "Live WS" : "Offline"}</span>
            </div>
          </div>
        </div>

        {error ? (
          <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
            {error}
          </div>
        ) : null}
      </section>

      {/* Workspace Content */}
      {wsClient && activeBoardId ? (
        isKanbanMode ? (
          <section className="min-w-0">
            <Board
              ws={wsClient}
              user={user}
              boardId={activeBoardId}
              companyUsers={companyUsers}
            />
          </section>
        ) : (
          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="space-y-6 min-w-0">
              {isChatMode ? (
                <ChatPanel
                  ws={wsClient}
                  user={user}
                  boardId={activeBoardId}
                  presence={presence}
                  initialMessages={chatMessages}
                  expanded
                />
              ) : (
                <PaperDoc
                  ws={wsClient}
                  userId={user.userId}
                  boardId={activeBoardId}
                  expanded
                />
              )}
            </div>

            {/* Right Collaborative Sidebar */}
            <aside className="space-y-6">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-[var(--foreground)]">
                    Live Participants
                  </h2>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--muted)]">
                    {presence.length}
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {presence.length ? (
                    presence.map((person) => (
                      <div
                        key={person.userId}
                        className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2"
                      >
                        <span
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs"
                          style={{ backgroundColor: person.color }}
                        >
                          {person.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-[var(--foreground)]">
                            {person.name}
                          </div>
                          <div className="text-[10px] text-[var(--muted)] capitalize">
                            {person.role}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3 text-xs text-[var(--muted)]">
                      No other participants currently connected.
                    </div>
                  )}
                </div>
              </div>

              {isPaperMode ? (
                <ChatPanel
                  ws={wsClient}
                  user={user}
                  boardId={activeBoardId}
                  presence={presence}
                  initialMessages={chatMessages}
                />
              ) : null}
            </aside>
          </section>
        )
      ) : (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 text-center text-sm text-[var(--muted)]">
          {boards.length === 0
            ? "Loading workspace boards..."
            : "Connecting to WebSocket room..."}
        </div>
      )}
    </div>
  );
}
