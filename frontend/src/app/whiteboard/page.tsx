"use client";

import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { usePlayground } from "@/components/playground/PlaygroundContext";
import { WhiteboardWorkspace } from "@/components/whiteboard/WhiteboardWorkspace";

function WhiteboardWithContext() {
  const { user } = usePlayground();
  return <WhiteboardWorkspace authUser={user} />;
}

export default function WhiteboardPage() {
  return (
    <PlaygroundShell>
      <WhiteboardWithContext />
    </PlaygroundShell>
  );
}
