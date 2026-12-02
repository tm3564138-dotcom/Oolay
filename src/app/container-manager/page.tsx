import type { Metadata } from "next";
import { RefreshButton } from "@/components/system/RefreshButton";
import { SystemShell } from "@/components/system/SystemShell";
import { StatusPill } from "@/components/system/ui";
import { requireUser } from "@/lib/auth";
import { getSystemSnapshot } from "@/lib/system";
import { formatDuration } from "@/lib/format";

export const metadata: Metadata = { title: "Container manager" };

export default async function ContainerManagerPage() {
  await requireUser();
  const snapshot = await getSystemSnapshot();

  return (
    <SystemShell
      title="Container manager"
      subtitle="Containers defined in this project and their current state."
    >
      <div className="mb-3 flex justify-end">
        <RefreshButton />
      </div>

      <div className="space-y-3">
        {snapshot.services.map((service) => (
          <section key={service.name} className="glass rounded-[24px] p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-mono text-sm font-bold">
                  app-{service.name}-1
                </h2>
                <p className="mt-0.5 text-xs text-ink/45">
                  {service.image} · {service.kind}
                </p>
              </div>
              <StatusPill status={service.status} />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-ink/45">Port</dt>
                <dd className="mt-0.5 font-mono font-semibold">
                  {service.port}
                </dd>
              </div>
              <div>
                <dt className="text-ink/45">
                  {service.name === "web" ? "Uptime" : "Check"}
                </dt>
                <dd className="mt-0.5 font-semibold">
                  {service.name === "web"
                    ? formatDuration(snapshot.uptimeSeconds)
                    : service.detail}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex gap-2">
              {["Start", "Stop", "Restart"].map((action) => (
                <button
                  key={action}
                  type="button"
                  disabled
                  title="Container lifecycle control requires Docker socket access"
                  className="flex-1 cursor-not-allowed rounded-full border border-white/70 bg-white/45 py-2 text-xs font-bold text-ink/35"
                >
                  {action}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="glass mt-3 rounded-[22px] px-5 py-4">
        <p className="text-xs leading-relaxed text-muted">
          <span className="font-bold text-ink">Actions are disabled.</span>{" "}
          Starting, stopping or restarting containers needs the Docker socket,
          which is not mounted into the app container — giving a web app that
          control would let any request manage the host. Container lifecycle is
          handled by the platform instead. Status on this page is live.
        </p>
      </div>
    </SystemShell>
  );
}
