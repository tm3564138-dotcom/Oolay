import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Market" };

export default async function MarketPage() {
  if (!(await getCurrentUser())) redirect("/signin");

  return (
    <AppShell>
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          Videos &amp; finds
        </p>
        <h1 className="mt-1 text-[22px] font-extrabold tracking-tight">Market</h1>
      </header>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="glass rounded-[22px] p-4">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/70 text-brand">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="6" width="16" height="12" rx="2.5" />
              <path d="m10 9.5 4.5 2.5-4.5 2.5v-5Z" />
            </svg>
          </span>
          <p className="mt-3 text-sm font-bold">Videos</p>
          <p className="text-xs text-ink/45">Coming soon</p>
        </div>
        <div className="glass rounded-[22px] p-4">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/70 text-brand">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6.2 8h11.6l-.9 11a1.5 1.5 0 0 1-1.5 1.4H8.6a1.5 1.5 0 0 1-1.5-1.4L6.2 8Z" />
              <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
            </svg>
          </span>
          <p className="mt-3 text-sm font-bold">Shops</p>
          <p className="text-xs text-ink/45">Coming soon</p>
        </div>
      </div>

      <section className="glass mt-4 rounded-[26px] px-6 py-12 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/70 text-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6.2 8h11.6l-.9 11a1.5 1.5 0 0 1-1.5 1.4H8.6a1.5 1.5 0 0 1-1.5-1.4L6.2 8Z" />
            <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
          </svg>
        </span>
        <h2 className="mt-4 text-lg font-bold">Market opens soon</h2>
        <p className="mx-auto mt-1.5 max-w-xs text-sm leading-relaxed text-muted">
          Videos, products and shops from your circle will show up here.
        </p>
      </section>
    </AppShell>
  );
}
