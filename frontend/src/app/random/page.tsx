"use client";

import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { FolderImporterWorkspace } from "@/components/whiteboard/FolderImporterWorkspace";

export default function Random() {
  return (
    <PlaygroundShell>
      <FolderImporterWorkspace />
    </PlaygroundShell>
  );
}
