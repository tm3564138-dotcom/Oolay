import type { Metadata } from "next";
import { LogsView } from "@/components/system/LogsView";
import { SystemShell } from "@/components/system/SystemShell";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "System logs" };

export default async function LogsPage() {
  await requireUser();

  return (
    <SystemShell
      title="System logs"
      subtitle="Application events — sign-ups, sign-ins and errors — newest first."
    >
      <LogsView />
    </SystemShell>
  );
}
