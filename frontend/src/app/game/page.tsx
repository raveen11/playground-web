"use client";

import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { usePlayground } from "@/components/playground/PlaygroundContext";
import { GameWorkspace } from "@/components/game/GameWorkspace";

function GameWithContext() {
  const { user } = usePlayground();
  return <GameWorkspace authUser={user} />;
}

export default function GamePage() {
  return (
    <PlaygroundShell>
      <GameWithContext />
    </PlaygroundShell>
  );
}