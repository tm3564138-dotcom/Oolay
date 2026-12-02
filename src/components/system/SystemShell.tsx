import Link from "next/link";
import { SystemTabs } from "@/components/system/SystemTabs";

export function SystemShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="app-bg min-h-screen">
      <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-5">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/feed"
            className="glass rounded-full px-3.5 py-1.5 text-xs font-bold text-ink/60 transition hover:text-ink"
          >
            ← Back to app
          </Link>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/35">
            System console
          </span>
        </div>

        <header className="mt-5">
          <h1 className="text-[26px] font-extrabold tracking-tight">{title}</h1>
          {subtitle ? (
            <p className="mt-1 text-sm text-ink/55">{subtitle}</p>
          ) : null}
        </header>

        <SystemTabs />

        <main className="mt-5">{children}</main>
      </div>
    </div>
  );
}
