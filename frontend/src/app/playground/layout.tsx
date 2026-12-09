import { PlaygroundShell } from "@/components/playground/PlaygroundShell";

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PlaygroundShell>{children}</PlaygroundShell>;
}
