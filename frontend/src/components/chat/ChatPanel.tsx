"use client";

import { useEffect, useRef, useState } from "react";
import type { PresenceUser } from "@kanban/shared";
import type { ChatMessage, WebSocketClient } from "@/websocket";
import { api } from "@/lib/apiClient";

type User = {
  userId: string;
  name: string;
};

function formatTime(timestamp?: string) {
  if (!timestamp) return "";
  try {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

export default function ChatPanel({
  ws,
  user,
  boardId,
  presence,
  initialMessages = [],
  expanded = false,
}: {
  ws: WebSocketClient;
  user: User;
  boardId: string;
  presence: PresenceUser[];
  initialMessages?: ChatMessage[];
  expanded?: boolean;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const typingTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  useEffect(() => {
    const unsubs = [
      ws.on("chat:history", (msg) => {
        setMessages(msg.messages);
      }),
      ws.on("chat:message", (msg) => {
        if (!msg.userId || !msg.name || !msg.text || !msg.sentAt) return;

        const next: ChatMessage = {
          id: msg.id ?? `${msg.userId}-${msg.sentAt}`,
          userId: msg.userId,
          name: msg.name,
          color: msg.color ?? "#64748b",
          text: msg.text,
          sentAt: msg.sentAt,
        };

        setMessages((prev) => {
          const exists = prev.some(
            (m) =>
              m.id === next.id ||
              (m.userId === next.userId &&
                m.text === next.text &&
                m.sentAt === next.sentAt),
          );
          return exists ? prev : [...prev, next];
        });
      }),
      ws.on("chat:typing", (msg) => {
        if (!msg.userId || msg.isTyping === undefined) return;
        setTypingUsers((prev) => {
          const next = msg.isTyping
            ? [...new Set([...prev, msg.userId])]
            : prev.filter((id) => id !== msg.userId);
          return next.filter((id) => id !== user.userId);
        });
      }),
    ];

    return () => unsubs.forEach((u) => u());
  }, [ws, user.userId]);

  const sendTyping = (isTyping: boolean) => {
    if (!ws.isConnected) return;
    ws.send({
      type: "chat:typing",
      boardId,
      userId: user.userId,
      name: user.name,
      isTyping,
    });
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const text = input.trim();
    const sentAt = new Date().toISOString();
    const color =
      presence.find((p) => p.userId === user.userId)?.color ?? "#64748b";

    const next: ChatMessage = {
      id: crypto.randomUUID(),
      userId: user.userId,
      name: user.name,
      color,
      text,
      sentAt,
    };

    setMessages((prev) => [...prev, next]);
    setInput("");
    sendTyping(false);

    try {
      api.chat.sendMessage({ content: text, boardId }).catch(() => {
        // Handled silently if server WS also persists
      });
    } catch {
      // Ignored
    }

    if (ws.isConnected) {
      ws.send({
        type: "chat:message",
        boardId,
        userId: user.userId,
        name: user.name,
        text,
        sentAt,
      });
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    try {
      await api.chat.deleteMessage(msgId);
      setMessages((prev) => prev.filter((m) => m.id !== msgId));
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== msgId));
    }
  };

  const onInputChange = (value: string) => {
    setInput(value);
    const typing = value.trim().length > 0;
    sendTyping(typing);
    if (typingTimeoutRef.current) window.clearTimeout(typingTimeoutRef.current);
    if (typing) {
      typingTimeoutRef.current = window.setTimeout(
        () => sendTyping(false),
        1200,
      );
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Team chat
        </h2>
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
          Synced
        </span>
      </div>

      <div
        className={`${
          expanded ? "min-h-[360px] max-h-[540px]" : "max-h-[340px]"
        } space-y-3 overflow-y-auto pr-1`}
      >
        {messages.length ? (
          messages.map((message) => {
            const isOutgoing = message.userId === user.userId;
            return (
              <div
                key={message.id}
                className={`group flex ${isOutgoing ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] ${isOutgoing ? "items-end" : "items-start"} flex flex-col gap-1`}
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-dark)]">
                    {!isOutgoing ? (
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white"
                        style={{ backgroundColor: message.color }}
                      >
                        {message.name.charAt(0).toUpperCase()}
                      </span>
                    ) : null}
                    <span>{isOutgoing ? "You" : message.name}</span>
                    {isOutgoing ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(message.id)}
                        className="text-[var(--muted-dark)] opacity-0 group-hover:opacity-100 hover:text-rose-500 transition text-xs ml-1"
                        title="Delete message"
                      >
                        ✕
                      </button>
                    ) : null}
                  </div>
                  <div
                    className={`rounded-2xl px-3.5 py-2 text-xs sm:text-sm leading-relaxed shadow-xs ${
                      isOutgoing
                        ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white"
                        : "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
                    }`}
                  >
                    {message.text}
                  </div>
                  <span className="font-mono text-[10px] text-[var(--muted-dark)]">
                    {formatTime(message.sentAt)}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5 text-xs text-[var(--muted)]">
            No messages yet. Start the conversation.
          </div>
        )}

        {typingUsers.length ? (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--muted)]">
            {typingUsers
              .map((id) => {
                const person = presence.find((entry) => entry.userId === id);
                return person
                  ? `${person.name} is typing...`
                  : "Someone is typing...";
              })
              .join(" • ")}
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Type a message..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs sm:text-sm text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)]"
        />
        <button
          type="button"
          onClick={sendMessage}
          className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-95"
        >
          Send
        </button>
      </div>
    </div>
  );
}
