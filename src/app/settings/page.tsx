import type { Metadata } from "next";
import { SystemShell } from "@/components/system/SystemShell";
import { requireUser } from "@/lib/auth";
import { safeDatabaseInfo, getSystemSnapshot } from "@/lib/system";
import { formatDuration } from "@/lib/format";

export const metadata: Metadata = { title: "Configuration" };

export default async function SettingsPage() {
  await requireUser();
  const snapshot = await getSystemSnapshot();
  const database = safeDatabaseInfo();

  const settings = [
    { label: "App name", value: "VOLOUR" },
    { label: "Environment", value: process.env.NODE_ENV ?? "unknown" },
    { label: "Node.js", value: snapshot.runtime.node },
    { label: "Platform", value: snapshot.runtime.platform },
    {
      label: "Preview mode",
      value: process.env.BASE44_PREVIEW_MODE === "1" ? "enabled" : "disabled",
    },
    { label: "Session cookie", value: "oolay_session (httpOnly)" },
    { label: "Session lifetime", value: "30 days" },
    { label: "Web uptime", value: formatDuration(snapshot.uptimeSeconds) },
  ];

  return (
    <SystemShell
      title="Configuration"
      subtitle="Read-only view of the runtime configuration for this project."
    >
      <section className="glass overflow-hidden rounded-[24px]">
        <dl className="divide-y divide-white/60">
          {settings.map((setting) => (
            <div
              key={setting.label}
              className="flex items-center justify-between gap-3 px-5 py-3"
            >
              <dt className="text-xs font-semibold text-ink/50">
                {setting.label}
              </dt>
              <dd className="text-xs font-bold">{setting.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="glass mt-3 rounded-[24px] p-5">
        <h2 className="text-sm font-bold">Database</h2>
        {database ? (
          <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-ink/45">Host</dt>
              <dd className="mt-0.5 font-mono font-semibold">{database.host}</dd>
            </div>
            <div>
              <dt className="text-ink/45">Port</dt>
              <dd className="mt-0.5 font-mono font-semibold">{database.port}</dd>
            </div>
            <div>
              <dt className="text-ink/45">Database</dt>
              <dd className="mt-0.5 font-mono font-semibold">
                {database.database}
              </dd>
            </div>
            <div>
              <dt className="text-ink/45">User</dt>
              <dd className="mt-0.5 font-mono font-semibold">{database.user}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-2 text-xs text-muted">
            Database connection details are not available.
          </p>
        )}
      </section>

      <div className="glass mt-3 rounded-[22px] px-5 py-4">
        <p className="text-xs leading-relaxed text-muted">
          <span className="font-bold text-ink">Read-only by design.</span>{" "}
          Secrets and deployment configuration are managed by the platform and
          are never shown or edited here. Changing them from the app would
          bypass the encrypted secret store, so the platform dashboard is the
          place to update them.
        </p>
      </div>
    </SystemShell>
  );
}
