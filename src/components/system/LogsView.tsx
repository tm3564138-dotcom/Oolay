"use client";

import { useEffect, useMemo, useState } from "react";
import { StatusPill } from "@/components/system/ui";
import { formatClock } from "@/lib/format";
import type { SystemEventDto } from "@/lib/system-types";

const filters = [
  { key: "all", label: "All" },
  { key: "info", label: "Info" },
  { key: "warn", label: "Warnings" },
  { key: "error", label: "Errors" },
];

export function LogsView() {
  const [events, setEvents] = useState<SystemEventDto[]>([]);
  const [filter, setFilter] = useState("all");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/system/logs", {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("logs failed");
        const data = (await response.json()) as { events?: SystemEventDto[] };
        if (!cancelled) {
          setEvents(data.events ?? []);
          setReady(true);
          setError("");
        }
      } catch {
        if (!cancelled) setError("Could not load logs.");
      }
    }

    load();
    const timer = setInterval(load, 3000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const visible = useMemo(
    () =>
      filter === "all" ? events : events.filter((event) => event.level === filter),
    [events, filter],
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {filters.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                filter === item.key
                  ? "bg-ink text-white"
                  : "glass text-ink/55 hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink/45">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Live · updates every 3s
        </span>
      </div>

      {error ? (
        <p className="rounded-xl bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700">
          {error}
        </p>
      ) : null}

      <div className="glass overflow-hidden rounded-[24px]">
        {!ready ? (
          <p className="px-5 py-8 text-sm text-muted">Loading events…</p>
        ) : visible.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-sm font-semibold">No events yet</p>
            <p className="mt-1 text-xs text-muted">
              Sign-ups, sign-ins and errors will appear here as they happen.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-white/60">
            {visible.map((event) => (
              <li key={event.id} className="flex items-start gap-3 px-4 py-3">
                <span className="mt-0.5 font-mono text-[11px] text-ink/40">
                  {formatClock(event.createdAt)}
                </span>
                <StatusPill status={event.level} />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold leading-snug">
                    {event.message}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-wide text-ink/35">
                    {event.type}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
