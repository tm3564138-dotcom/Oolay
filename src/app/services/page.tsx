import type { Metadata } from "next";
import { RefreshButton } from "@/components/system/RefreshButton";
import { SystemShell } from "@/components/system/SystemShell";
import { StatusPill } from "@/components/system/ui";
import { requireUser } from "@/lib/auth";
import { getSystemSnapshot } from "@/lib/system";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesPage() {
  await requireUser();
  const snapshot = await getSystemSnapshot();

  return (
    <SystemShell
      title="Services"
      subtitle="Every service defined for this project and its current status."
    >
      <div className="mb-3 flex justify-end">
        <RefreshButton />
      </div>

      <div className="space-y-3">
        {snapshot.services.map((service) => (
          <section key={service.name} className="glass rounded-[24px] p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-mono text-sm font-bold">{service.name}</h2>
                <p className="mt-0.5 text-xs text-ink/45">
                  {service.kind} · {service.image}
                </p>
              </div>
              <StatusPill status={service.status} />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-ink/45">Port</dt>
                <dd className="mt-0.5 font-mono font-semibold">{service.port}</dd>
              </div>
              <div>
                <dt className="text-ink/45">Last check</dt>
                <dd className="mt-0.5 font-semibold">{service.detail}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>

      <div className="glass mt-3 rounded-[22px] px-5 py-4">
        <p className="text-xs leading-relaxed text-muted">
          <span className="font-bold text-ink">How status is measured:</span>{" "}
          <span className="font-mono">web</span> is healthy when it serves this
          page; <span className="font-mono">db</span> is healthy when a live
          query answers within the check. This page reads real state — it does
          not simulate a health check.
        </p>
      </div>
    </SystemShell>
  );
}
