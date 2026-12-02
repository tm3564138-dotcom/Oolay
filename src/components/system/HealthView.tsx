"use client";

import { useEffect, useState } from "react";
import { Meter, StatCard } from "@/components/system/ui";
import { formatBytes, formatClock, formatDuration } from "@/lib/format";
import type { SystemSnapshot } from "@/lib/system-types";

export function HealthView() {
  const [snapshot, setSnapshot] = useState<SystemSnapshot | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/system/snapshot", {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("snapshot failed");
        const data = (await response.json()) as SystemSnapshot;
        if (!cancelled) {
          setSnapshot(data);
          setError("");
        }
      } catch {
        if (!cancelled) setError("Live metrics are unavailable right now.");
      }
    }

    load();
    const timer = setInterval(load, 4000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  if (!snapshot) {
    return (
      <div className="glass rounded-[24px] p-6 text-sm text-muted">
        {error || "Reading live metrics…"}
      </div>
    );
  }

  const cpuPercent =
    snapshot.cpu.cores > 0 ? snapshot.cpu.load1 / snapshot.cpu.cores : 0;
  const systemUsed = snapshot.memory.total - snapshot.memory.free;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 text-[11px] font-semibold text-ink/45">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Live · updates every 4s
        </span>
        <span>Sampled {formatClock(snapshot.generatedAt)}</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Uptime"
          value={formatDuration(snapshot.uptimeSeconds)}
          hint="web process"
        />
        <StatCard
          label="DB latency"
          value={
            snapshot.db.latencyMs != null ? `${snapshot.db.latencyMs} ms` : "—"
          }
          hint={`${snapshot.db.connections ?? 0} connections`}
        />
      </div>

      <section className="glass rounded-[24px] p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">CPU load</h2>
          <span className="text-xs font-semibold text-ink/45">
            {snapshot.cpu.cores} cores
          </span>
        </div>
        <p className="mt-2 text-[22px] font-extrabold">
          {snapshot.cpu.load1.toFixed(2)}
        </p>
        <Meter
          value={Math.min(snapshot.cpu.load1, snapshot.cpu.cores)}
          max={snapshot.cpu.cores}
          tone={cpuPercent > 0.8 ? "amber" : "emerald"}
        />
        <p className="mt-2 text-[11px] text-muted">
          1 min {snapshot.cpu.load1.toFixed(2)} · 5 min{" "}
          {snapshot.cpu.load5.toFixed(2)} · 15 min{" "}
          {snapshot.cpu.load15.toFixed(2)}
        </p>
      </section>

      <section className="glass rounded-[24px] p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">Memory</h2>
          <span className="text-xs font-semibold text-ink/45">
            {formatBytes(snapshot.memory.rss)} RSS
          </span>
        </div>
        <p className="mt-2 text-[22px] font-extrabold">
          {formatBytes(snapshot.memory.heapUsed)}
          <span className="ml-1 text-sm font-semibold text-ink/40">
            / {formatBytes(snapshot.memory.heapTotal)} heap
          </span>
        </p>
        <Meter
          value={snapshot.memory.heapUsed}
          max={snapshot.memory.heapTotal}
        />
        <p className="mt-2 text-[11px] text-muted">
          System memory {formatBytes(systemUsed)} used of{" "}
          {formatBytes(snapshot.memory.total)}
        </p>
        <Meter
          value={systemUsed}
          max={snapshot.memory.total}
          tone="emerald"
        />
      </section>

      <section className="glass rounded-[24px] p-5">
        <h2 className="text-sm font-bold">Database</h2>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-base font-extrabold">
              {snapshot.db.latencyMs != null
                ? `${snapshot.db.latencyMs} ms`
                : "—"}
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/45">
              Latency
            </p>
          </div>
          <div>
            <p className="text-base font-extrabold">
              {snapshot.db.connections ?? "—"}
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/45">
              Connections
            </p>
          </div>
          <div>
            <p className="text-base font-extrabold">
              {formatBytes(snapshot.db.sizeBytes)}
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/45">
              Size
            </p>
          </div>
        </div>
      </section>

      <section className="glass rounded-[24px] p-5">
        <h2 className="text-sm font-bold">Runtime</h2>
        <dl className="mt-3 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink/45">Node</dt>
            <dd className="font-semibold">{snapshot.runtime.node}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink/45">Platform</dt>
            <dd className="font-semibold">{snapshot.runtime.platform}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink/45">Host</dt>
            <dd className="max-w-[60%] truncate font-mono text-[11px] font-semibold">
              {snapshot.runtime.hostname}
            </dd>
          </div>
        </dl>
      </section>

      {error ? (
        <p className="text-xs font-semibold text-rose-600">{error}</p>
      ) : null}
    </div>
  );
}
