"use client";

import { useEffect, useState } from "react";
import type { PresenceUser } from "@kanban/shared";
import { useWebSocket } from "@/components/WebSocketProvider";
import { type CompanyUser } from "@/lib/apiClient";
import { useRoomJoin } from "@/websocket";

type WrestlingCard = {
  id: string;
  name: string;
  userId: string;
};

type User = {
  userId: string;
  name: string;
  role: string;
  email?: string;
  usersList?: WrestlingCard[];
  userData?: Record<string, unknown> | null;
};

type ThrownCardsByUser = Record<string, WrestlingCard[]>;

type TableState = {
  playerDecks: Record<string, WrestlingCard[]>;
  thrownCards: ThrownCardsByUser;
  lastThrow: { userId: string; card: WrestlingCard } | null;
  winner: { userId: string; letter: string } | null;
};

const wrestlingCards = [
  "Randy Savage",
  "The Rock",
  "Stone Cold",
  "The Undertaker",
  "Shawn Michaels",
  "Bret Hart",
  "Triple H",
  "Mick Foley",
  "Kane",
  "Chris Jericho",
  "Hulk Hogan",
  "John Cena",
  "The Big Show",
  "Rey Mysterio",
  "Goldberg",
  "Kurt Angle",
  "Eddie Guerrero",
  "Edge",
  "Batista",
  "Ric Flair",
];

const createRandomDeck = (userId: string): WrestlingCard[] => {
  return [...wrestlingCards]
    .sort(() => Math.random() - 0.5)
    .map((name, index) => ({
      id: `${userId}-card-${index}`,
      name,
      userId,
    }));
};

export function GameWorkspace({ authUser }: { authUser: CompanyUser }) {
  const { client, connected } = useWebSocket();

  const [user] = useState<User>(() => ({
    userId: authUser.id,
    name: authUser.name,
    role:
      authUser.role === "company_admin" || authUser.role === "super_admin"
        ? "admin"
        : "editor",
    email: authUser.email,
    usersList: createRandomDeck(authUser.id),
  }));
  const [presence, setPresence] = useState<PresenceUser[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [winnerBanner, setWinnerBanner] = useState<string | null>(null);

  const [lobbyInput, setLobbyInput] = useState("arena-room-1");
  const [activeLobbyId, setActiveLobbyId] = useState("");

  const [table, setTable] = useState<TableState>({
    playerDecks: {},
    thrownCards: {},
    lastThrow: null,
    winner: null,
  });

  useRoomJoin(client, connected, user, activeLobbyId);

  useEffect(() => {
    if (!client) return;

    const unsubs = [
      client.on("presence:update", (msg) => {
        setPresence(msg.users);
      }),
      client.on("error", (msg) => {
        setError(msg.message ?? "Something went wrong.");
      }),
    ];

    return () => unsubs.forEach((unsubscribe) => unsubscribe());
  }, [client]);

  useEffect(() => {
    if (presence.length === 0) return;

    setTable((previous) => {
      const nextDecks = { ...previous.playerDecks };

      presence.forEach((player) => {
        if (!nextDecks[player.userId]) {
          nextDecks[player.userId] = createRandomDeck(player.userId);
        }
      });

      Object.keys(nextDecks).forEach((userId) => {
        const stillPresent = presence.some((player) => player.userId === userId);
        if (!stillPresent) {
          delete nextDecks[userId];
        }
      });

      return { ...previous, playerDecks: nextDecks };
    });
  }, [presence]);

  const applyThrownCard = (userId: string, card: WrestlingCard) => {
    setTable((previous) => {
      if (previous.thrownCards[userId]?.some((c) => c.id === card.id)) {
        return previous;
      }

      const isMatch =
        previous.lastThrow &&
        previous.lastThrow.userId !== userId &&
        previous.lastThrow.card.name.charAt(0).toLowerCase() ===
          card.name.charAt(0).toLowerCase();

      if (isMatch && previous.lastThrow) {
        const winnerId = userId;
        const loserId = previous.lastThrow.userId;

        const wonCards = [
          ...(previous.thrownCards[winnerId] ?? []),
          ...(previous.thrownCards[loserId] ?? []),
          card,
        ];

        return {
          ...previous,
          playerDecks: {
            ...previous.playerDecks,
            [winnerId]: [
              ...(previous.playerDecks[winnerId] ?? []),
              ...wonCards,
            ],
          },
          thrownCards: {
            ...previous.thrownCards,
            [winnerId]: [],
            [loserId]: [],
          },
          lastThrow: null,
          winner: { userId: winnerId, letter: card.name.charAt(0) },
        };
      }

      return {
        ...previous,
        thrownCards: {
          ...previous.thrownCards,
          [userId]: [...(previous.thrownCards[userId] ?? []), card],
        },
        lastThrow: { userId, card },
      };
    });
  };

  useEffect(() => {
    if (!table.winner) return;

    const winnerName =
      presence.find((p) => p.userId === table.winner!.userId)?.name ??
      "A player";

    setWinnerBanner(
      `${winnerName} wins the match with matching "${table.winner!.letter}" card!`,
    );
    setTable((previous) => ({ ...previous, winner: null }));
  }, [table.winner, presence]);

  const handleThrowCard = (userId: string) => {
    if (!user || user.userId !== userId) return;

    const deck = table.playerDecks[userId] ?? [];
    if (deck.length === 0) return;

    if (table.lastThrow?.userId === userId) return;

    const topCard = deck[0];

    setTable((previous) => ({
      ...previous,
      playerDecks: {
        ...previous.playerDecks,
        [userId]: (previous.playerDecks[userId] ?? []).slice(1),
      },
    }));

    if (client) {
      client.send({
        type: "game:throw-card",
        boardId: activeLobbyId,
        userId,
        card: topCard,
      });
    }
  };

  useEffect(() => {
    if (!client) return;

    const unsubs = [
      client.on("presence:update", (msg) => {
        setPresence(msg.users);
      }),
      client.on("game:throw-card", (msg) => {
        if (activeLobbyId !== msg.boardId) return;
        applyThrownCard(msg.userId, msg.card);
      }),
      client.on("error", (msg) => {
        setError(msg.message ?? "Something went wrong.");
      }),
    ];

    return () => unsubs.forEach((unsubscribe) => unsubscribe());
  }, [client, activeLobbyId]);

  const handleJoinLobby = (e: React.FormEvent) => {
    e.preventDefault();

    if (lobbyInput.trim()) {
      setActiveLobbyId(lobbyInput.trim());
      setWinnerBanner(null);
      setError(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Realtime State Machine
              </span>
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                WebSocket Room Engine
              </span>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Multiplayer Card Match Lab
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
              Turn-based multiplayer card lobby testing synchronized presence, turn enforcement, and deterministic pile matching.
            </p>
          </div>

          {activeLobbyId ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
                Lobby: {activeLobbyId} · {presence.length} players
              </span>
              <button
                type="button"
                onClick={() => setActiveLobbyId("")}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)]"
              >
                Leave Lobby
              </button>
            </div>
          ) : null}
        </div>
      </section>

      {!activeLobbyId ? (
        <section className="mx-auto max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-bold text-[var(--foreground)]">
              Join or Create a Match Lobby
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Share the same Lobby ID with another player tab to play in real time.
            </p>
          </div>

          <form onSubmit={handleJoinLobby} className="space-y-3">
            <input
              value={lobbyInput}
              onChange={(e) => setLobbyInput(e.target.value)}
              placeholder="Enter Lobby ID (e.g. arena-room-1)"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)]"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 hover:opacity-95 transition-opacity"
            >
              Join / Create Lobby
            </button>
          </form>
        </section>
      ) : (
        <div className="space-y-6">
          {winnerBanner ? (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-5 py-3.5 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-200">
              <span>{winnerBanner}</span>
              <button
                type="button"
                onClick={() => setWinnerBanner(null)}
                className="text-xs opacity-70 hover:opacity-100"
              >
                Dismiss
              </button>
            </div>
          ) : null}

          {/* Game Table */}
          <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 min-h-[260px]">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-emerald-900 dark:text-emerald-200">
                Game Table
              </h3>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                  connected
                    ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
                    : "border-rose-500/30 bg-rose-500/15 text-rose-700 dark:text-rose-200"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    connected ? "bg-emerald-500" : "bg-rose-500"
                  }`}
                />
                {connected ? "Connected" : "Disconnected"}
              </span>
            </div>

            {Object.values(table.thrownCards).every(
              (cards) => cards.length === 0,
            ) ? (
              <div className="flex items-center justify-center h-40 rounded-xl border border-dashed border-emerald-500/30 bg-[var(--card)]/50">
                <p className="text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm">
                  Throw a card from your deck below to start the round
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(table.thrownCards).map(([userId, cards]) => {
                  if (cards.length === 0) return null;
                  const isMe = userId === user.userId;

                  return (
                    <div key={userId}>
                      <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200 mb-2">
                        {presence.find((p) => p.userId === userId)?.name}
                        {isMe ? " (You)" : ""}
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {cards.map((card, index) => (
                          <div
                            key={card.id}
                            className={`w-24 h-32 rounded-xl border-2 shadow-sm p-3 flex flex-col justify-between ${
                              isMe
                                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                : "border-[var(--border)] bg-[var(--card)]"
                            }`}
                          >
                            <span className="font-mono text-[10px] text-[var(--muted)]">
                              #{index + 1}
                            </span>
                            <span className="text-xs font-bold text-[var(--foreground)] text-center">
                              {card.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Players Grid */}
          <section className="space-y-4">
            <h3 className="text-base font-bold text-[var(--foreground)]">
              Players ({presence.length})
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {presence.map((player) => {
                const deck = table.playerDecks[player.userId] ?? [];
                const isMe = player.userId === user.userId;
                const canThrow =
                  isMe && table.lastThrow?.userId !== player.userId;

                return (
                  <div
                    key={player.userId}
                    className={`rounded-2xl border p-4 shadow-sm ${
                      isMe
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)]"
                        : "border-[var(--border)] bg-[var(--card)]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                        <span className="truncate text-sm font-semibold text-[var(--foreground)]">
                          {player.name}
                        </span>
                        {isMe && (
                          <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold text-white">
                            YOU
                          </span>
                        )}
                      </div>

                      <span className="font-mono text-xs text-[var(--muted)]">
                        {deck.length} cards
                      </span>
                    </div>

                    <div className="flex justify-center mb-4">
                      {deck.length > 0 ? (
                        <div className="relative w-24 h-32">
                          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-xl bg-slate-400/40 border border-[var(--border)]" />
                          <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl bg-slate-500/40 border border-[var(--border)]" />
                          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 border-2 border-slate-600 flex items-center justify-center shadow-md">
                            <span className="text-white text-[11px] font-bold text-center tracking-wider">
                              MATCH
                              <br />
                              CARD
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="w-24 h-32 rounded-xl border-2 border-dashed border-[var(--border)] flex items-center justify-center">
                          <span className="text-xs text-[var(--muted-dark)]">
                            Empty
                          </span>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!isMe || deck.length === 0 || !canThrow}
                      onClick={() => handleThrowCard(player.userId)}
                      className={`w-full rounded-xl px-4 py-2 text-xs font-semibold transition ${
                        isMe && deck.length > 0 && canThrow
                          ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white hover:opacity-95"
                          : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-dark)] cursor-not-allowed"
                      }`}
                    >
                      {isMe
                        ? canThrow
                          ? "Throw Card"
                          : "Wait your turn"
                        : "Waiting for player"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {error ? (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      ) : null}
    </div>
  );
}

