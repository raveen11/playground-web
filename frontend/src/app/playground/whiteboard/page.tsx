"use client";

import { usePlayground } from "@/components/playground/PlaygroundContext";
import { WhiteboardWorkspace } from "@/components/whiteboard/WhiteboardWorkspace";

export default function PlaygroundWhiteboardPage() {
  const { user } = usePlayground();
  return <WhiteboardWorkspace authUser={user} />;
}

