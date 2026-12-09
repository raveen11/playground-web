"use client";

import Dashboard from "@/components/Dashboard";
import { usePlayground } from "@/components/playground/PlaygroundContext";
import { useWebSocket } from "@/components/WebSocketProvider";

/**
 * Dedicated collaborative Paper Doc screen using the same Dashboard layout,
 * live participants, and room chat.
 */
export default function PlaygroundPaperPage() {
  const { user } = usePlayground();
  const { client, connected } = useWebSocket();

  return (
    <Dashboard
      wsClient={client}
      wsConnected={connected}
      initialUser={user}
      mode="paper"
    />
  );
}

