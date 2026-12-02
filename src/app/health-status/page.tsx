import type { Metadata } from "next";
import { HealthView } from "@/components/system/HealthView";
import { SystemShell } from "@/components/system/SystemShell";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Health status" };

export default async function HealthStatusPage() {
  await requireUser();

  return (
    <SystemShell
      title="Health status"
      subtitle="Live CPU, memory and database metrics for the web container."
    >
      <HealthView />
    </SystemShell>
  );
}
