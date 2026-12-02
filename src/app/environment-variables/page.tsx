import type { Metadata } from "next";
import { SystemShell } from "@/components/system/SystemShell";
import { requireUser } from "@/lib/auth";
import { getSystemSnapshot } from "@/lib/system";

export const metadata: Metadata = { title: "Environment variables" };

export default async function EnvironmentVariablesPage() {
  await requireUser();
  const snapshot = await getSystemSnapshot();
  const setCount = snapshot.env.filter((item) => item.set).length;

  return (
    <SystemShell
      title="Environment variables"
      subtitle="Which keys the app can see. Values are never read or displayed."
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold text-ink/45">
          {setCount} of {snapshot.env.length} keys set
        </p>
        <span className="rounded-full bg-white/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink/40">
          Values hidden
        </span>
      </div>

      <ul className="glass divide-y divide-white/60 rounded-[24px] px-5">
        {snapshot.env.map((item) => (
          <li
            key={item.name}
            className="flex items-center justify-between gap-3 py-3"
          >
            <span className="min-w-0 truncate font-mono text-xs font-semibold">
              {item.name}
            </span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                item.set
                  ? "bg-emerald-500/15 text-emerald-700"
                  : "bg-white/60 text-ink/40"
              }`}
            >
              {item.set ? "Set" : "Not set"}
            </span>
          </li>
        ))}
      </ul>

      <div className="glass mt-3 rounded-[22px] px-5 py-4">
        <p className="text-xs leading-relaxed text-muted">
          <span className="font-bold text-ink">Why this page cannot edit them.</span>{" "}
          Secrets are stored encrypted by the platform and delivered to the app
          at runtime. The app can confirm a key exists, but reading or writing
          its value from the web app would expose credentials. To change a
          value, use the platform&apos;s secrets dashboard — the app picks up
          the new value when the service restarts.
        </p>
      </div>
    </SystemShell>
  );
}
