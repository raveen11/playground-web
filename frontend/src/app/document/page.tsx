"use client";

import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { DocumentsWorkspace } from "@/components/document/DocumentsWorkspace";

export default function DocumentsPage() {
  return (
    <PlaygroundShell>
      <DocumentsWorkspace />
    </PlaygroundShell>
  );
}
