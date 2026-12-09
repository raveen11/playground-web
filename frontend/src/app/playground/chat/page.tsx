"use client";

import Dashboard from "@/components/Dashboard";
import { usePlayground } from "@/components/playground/PlaygroundContext";
import { useWebSocket } from "@/components/WebSocketProvider";

/**
 * Dedicated realtime Team Chat workspace integrated inside the unified Playground Shell.
 */
export default function PlaygroundChatPage() {
  const { user } = usePlayground();
  const { client, connected } = useWebSocket();

  return (
    <Dashboard
      wsClient={client}
      wsConnected={connected}
      initialUser={user}
      mode="chat"
    />
  );
}
