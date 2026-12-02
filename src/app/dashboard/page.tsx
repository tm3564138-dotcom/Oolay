import type { Metadata } from "next";
import Link from "next/link";
import { RefreshButton } from "@/components/system/RefreshButton";
import { SystemShell } from "@/components/system/SystemShell";
import { Meter, SectionCard, StatCard, StatusPill } from "@/components/system/ui";
import { requireUser } from "@/lib/auth";
import { formatBytes, formatDateTime, formatDuration } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { getSystemSnapshot } from "@/lib/system";

export const metadata: Metadata = { title: "Dashboard" };

const quickLinks = [
  { href: "/services", label: "Services", hint: "Every service and its status" },
  { href: "/health-status", label: "Health", hint: "CPU, memory and database" },
  { href: "/logs", label: "Logs", hint: "Live event history" },
  { href: "/container-manager", label: "Containers", hint: "web and db containers" },
  { href: "/network-overview", label: "Network", hint: "How traffic flows" },
  { href: "/environment-variables", label: "Env vars", hint: "Which keys are set" },
];

export default async function DashboardPage() {
  await requireUser();

  const snapshot = await getSystemSnapshot();
  const recent = await prisma.systemEvent.findMany({
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  return (
    <SystemShell
      title="Dashboard"
      subtitle="A high-level summary of VOLOUR and its services."
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[11px] font-semibold text-ink/45">
          Sampled {formatDateTime(snapshot.generatedAt)}
        </p>
        <RefreshButton />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Users" value={String(snapshot.counts.users)} hint="accounts" />
        <StatCard
          label="Events (24h)"
          value={String(snapshot.counts.events24h)}
          hint="logged activity"
        />
        <StatCard
          label="DB latency"
          value={snapshot.db.latencyMs != null ? `${snapshot.db.latencyMs} ms` : "—"}
          hint={`${snapshot.db.connections ?? 0} connections`}
        />
        <StatCard
          label="Uptime"
          value={formatDuration(snapshot.uptimeSeconds)}
          hint="web process"
        />
      </div>

      <SectionCard
        title="Services"
        className="mt-3"
        action={
          <Link href="/services" className="text-xs font-bold text-brand">
            View all
          </Link>
        }
      >
        <ul className="divide-y divide-white/60">
          {snapshot.services.map((service) => (
            <li
              key={service.name}
              className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold">{service.name}</p>
                <p className="text-[11px] text-ink/45">
                  {service.kind} · {service.port}
                </p>
              </div>
              <StatusPill status={service.status} />
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard title="Resources" className="mt-3">
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Heap memory</span>
              <span className="text-ink/45">
                {formatBytes(snapshot.memory.heapUsed)} /{" "}
                {formatBytes(snapshot.memory.heapTotal)}
              </span>
            </div>
            <Meter value={snapshot.memory.heapUsed} max={snapshot.memory.heapTotal} />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>CPU load (1 min)</span>
              <span className="text-ink/45">
                {snapshot.cpu.load1.toFixed(2)} / {snapshot.cpu.cores} cores
              </span>
            </div>
            <Meter
              value={Math.min(snapshot.cpu.load1, snapshot.cpu.cores)}
              max={snapshot.cpu.cores}
              tone="emerald"
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Recent activity"
        className="mt-3"
        action={
          <Link href="/logs" className="text-xs font-bold text-brand">
            Open logs
          </Link>
        }
      >
        {recent.length === 0 ? (
          <p className="text-xs text-muted">
            No events yet. Sign-ups and sign-ins will show up here.
          </p>
        ) : (
          <ul className="divide-y divide-white/60">
            {recent.map((event) => (
              <li key={event.id} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                <StatusPill status={event.level} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold">
                    {event.message}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/35">
                    {formatDateTime(event.createdAt.toISOString())}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {quickLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="glass rounded-[20px] p-4 transition hover:bg-white/65"
          >
            <p className="text-sm font-bold">{link.label}</p>
            <p className="mt-0.5 text-[11px] text-ink/45">{link.hint}</p>
          </Link>
        ))}
      </div>
    </SystemShell>
  );
}
