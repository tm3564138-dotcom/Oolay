import type { Metadata } from "next";
import { SystemShell } from "@/components/system/SystemShell";
import { StatusPill } from "@/components/system/ui";
import { requireUser } from "@/lib/auth";
import { getSystemSnapshot } from "@/lib/system";

export const metadata: Metadata = { title: "Network overview" };

export default async function NetworkOverviewPage() {
  await requireUser();
  const snapshot = await getSystemSnapshot();

  const nodes = [
    {
      id: "browser",
      name: "Browser",
      detail: "Your device",
      port: "HTTPS · 443",
      status: "running",
    },
    {
      id: "proxy",
      name: "Preview proxy",
      detail: "Base44 edge",
      port: "HTTPS → HTTP",
      status: "running",
    },
    {
      id: "web",
      name: "web",
      detail: "Next.js dev server",
      port: "TCP · 3000",
      status: "running",
    },
    {
      id: "db",
      name: "db",
      detail: "PostgreSQL 16",
      port: "TCP · 5432",
      status: snapshot.db.ok ? "running" : "unreachable",
    },
  ];

  const links = ["HTTPS", "HTTP · 3000", "TCP · 5432"];

  const ports = [
    { port: "443", service: "Preview proxy", exposure: "Public HTTPS" },
    { port: "3000", service: "web", exposure: "Public via proxy" },
    { port: "5432", service: "db", exposure: "Internal only" },
  ];

  return (
    <SystemShell
      title="Network overview"
      subtitle="How a request travels through this project, and which ports are exposed."
    >
      <section className="glass rounded-[24px] p-5">
        {nodes.map((node, index) => (
          <div key={node.id}>
            <div className="flex items-center justify-between gap-3 rounded-[18px] border border-white/70 bg-white/55 px-4 py-3">
              <div className="min-w-0">
                <p className="font-mono text-sm font-bold">{node.name}</p>
                <p className="text-[11px] text-ink/45">
                  {node.detail} · {node.port}
                </p>
              </div>
              <StatusPill status={node.status} />
            </div>

            {index < nodes.length - 1 ? (
              <div className="flex flex-col items-center py-1">
                <span className="h-3 w-px bg-ink/15" />
                <span className="my-0.5 rounded-full bg-white/60 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-ink/40">
                  {links[index]}
                </span>
                <span className="h-3 w-px bg-ink/15" />
              </div>
            ) : null}
          </div>
        ))}
      </section>

      <section className="glass mt-3 overflow-hidden rounded-[24px]">
        <div className="border-b border-white/60 px-5 py-3">
          <h2 className="text-sm font-bold">Exposed ports</h2>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="bg-white/45 text-[10px] font-bold uppercase tracking-wide text-ink/45">
            <tr>
              <th className="px-5 py-2.5">Port</th>
              <th className="py-2.5">Service</th>
              <th className="px-5 py-2.5">Exposure</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/60">
            {ports.map((row) => (
              <tr key={row.port}>
                <td className="px-5 py-3 font-mono font-semibold">{row.port}</td>
                <td className="py-3 font-semibold">{row.service}</td>
                <td className="px-5 py-3 text-ink/55">{row.exposure}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="glass rounded-[20px] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
            DB connections
          </p>
          <p className="mt-1 text-[22px] font-extrabold">
            {snapshot.db.connections ?? "—"}
          </p>
          <p className="text-[11px] text-muted">active sessions</p>
        </div>
        <div className="glass rounded-[20px] p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
            DB latency
          </p>
          <p className="mt-1 text-[22px] font-extrabold">
            {snapshot.db.latencyMs != null ? `${snapshot.db.latencyMs} ms` : "—"}
          </p>
          <p className="text-[11px] text-muted">round trip</p>
        </div>
      </div>
    </SystemShell>
  );
}
