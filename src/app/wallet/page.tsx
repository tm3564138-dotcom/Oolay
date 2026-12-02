import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Wallet" };

const rows = [
  {
    title: "Top up",
    body: "Add funds when payments go live.",
    icon: (
      <>
        <rect x="4" y="6" width="16" height="12" rx="2.5" />
        <path d="M4 10h16" />
      </>
    ),
  },
  {
    title: "Send",
    body: "Send credit to friends in your circle.",
    icon: (
      <>
        <path d="M4 12h14" />
        <path d="m13 7 5 5-5 5" />
      </>
    ),
  },
  {
    title: "Earnings",
    body: "See what your content earns.",
    icon: (
      <>
        <path d="M4 19V9" />
        <path d="M10 19V5" />
        <path d="M16 19v-7" />
      </>
    ),
  },
];

export default async function WalletPage() {
  if (!(await getCurrentUser())) redirect("/signin");

  return (
    <AppShell>
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          Your money
        </p>
        <h1 className="mt-1 text-[22px] font-extrabold tracking-tight">Wallet</h1>
      </header>

      <section className="glass mt-4 rounded-[26px] p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          Balance
        </p>
        <p className="mt-2 text-[34px] font-extrabold tracking-tight">0.00</p>
        <p className="mt-1 text-xs text-muted">
          Top-ups and earnings will appear here.
        </p>
      </section>

      <section className="glass mt-4 divide-y divide-white/60 rounded-[26px] px-4">
        {rows.map((row) => (
          <div key={row.title} className="flex items-start gap-3 py-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/70 text-brand">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {row.icon}
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{row.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{row.body}</p>
            </div>
            <span className="rounded-full bg-white/60 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-ink/40">
              Soon
            </span>
          </div>
        ))}
      </section>
    </AppShell>
  );
}
