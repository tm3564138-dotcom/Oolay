const statusStyles: Record<string, string> = {
  running: "bg-emerald-500/15 text-emerald-700",
  degraded: "bg-amber-500/15 text-amber-700",
  unreachable: "bg-rose-500/15 text-rose-700",
  info: "bg-sky-500/15 text-sky-700",
  warn: "bg-amber-500/15 text-amber-700",
  error: "bg-rose-500/15 text-rose-700",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
        statusStyles[status] ?? "bg-white/60 text-ink/50"
      }`}
    >
      {status}
    </span>
  );
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="glass rounded-[22px] p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
        {label}
      </p>
      <p className="mt-1.5 text-[22px] font-extrabold leading-tight">{value}</p>
      {hint ? <p className="mt-0.5 text-[11px] text-muted">{hint}</p> : null}
    </div>
  );
}

export function Meter({
  value,
  max,
  tone = "brand",
}: {
  value: number;
  max: number;
  tone?: "brand" | "emerald" | "amber";
}) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const bar =
    tone === "emerald"
      ? "bg-emerald-500"
      : tone === "amber"
        ? "bg-amber-500"
        : "bg-gradient-to-r from-brand to-accent";

  return (
    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/60">
      <div
        className={`h-full rounded-full ${bar}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export function SectionCard({
  title,
  action,
  children,
  className = "",
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`glass rounded-[24px] p-5 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold">{title}</h2>
        {action}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}
