"use client";

import Dashboard from "@/components/Dashboard";
import { usePlayground } from "@/components/playground/PlaygroundContext";
import { useWebSocket } from "@/components/WebSocketProvider";

/**
 * Dedicated collaborative Multiplayer Kanban Board workspace
 * integrated inside the unified Playground Shell.
 */
export default function PlaygroundKanbanPage() {
  const { user } = usePlayground();
  const { client, connected } = useWebSocket();

  return (
    <Dashboard
      wsClient={client}
      wsConnected={connected}
      initialUser={user}
      mode="kanban"
    />
  );
}
