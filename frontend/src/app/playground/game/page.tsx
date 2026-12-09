"use client";

import { usePlayground } from "@/components/playground/PlaygroundContext";
import { GameWorkspace } from "@/components/game/GameWorkspace";

export default function PlaygroundGamePage() {
  const { user } = usePlayground();
  return <GameWorkspace authUser={user} />;
}

