import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/Avatar";
import { AppShell } from "@/components/app/AppShell";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Home" };

export default async function FeedPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/signin");

  const firstName = user.name.split(/\s+/)[0] ?? user.name;
  const memberSince = new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(user.createdAt);

  return (
    <AppShell>
      <header className="flex items-center justify-between gap-3">
        <Link href="/profile" className="flex min-w-0 items-center gap-3">
          <Avatar name={user.name} size={46} className="ring-2 ring-white/80" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
              Your journey
            </p>
            <p className="truncate text-[17px] font-extrabold leading-tight">
              With friends
            </p>
          </div>
        </Link>
        <span className="glass shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-ink/60">
          @{user.username}
        </span>
      </header>

      <section className="glass mt-5 rounded-[26px] px-5 py-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
          You&apos;re in
        </p>
        <h1 className="mt-1.5 text-[26px] font-extrabold leading-tight">
          Welcome, {firstName}.
        </h1>
        <p className="mt-1 text-sm text-muted">Joined {memberSince}</p>
      </section>

      <section className="glass mt-4 rounded-[26px] p-4">
        <div className="flex items-center gap-3">
          <Avatar name={user.name} size={40} />
          <div className="min-w-0 flex-1 rounded-full border border-white/80 bg-white/60 px-4 py-2.5 text-sm text-muted">
            Start a post…
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-ink/45">
            <span className="rounded-full bg-white/60 px-3 py-1.5">Photo</span>
            <span className="rounded-full bg-white/60 px-3 py-1.5">Video</span>
            <span className="rounded-full bg-white/60 px-3 py-1.5">Audio</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wide text-ink/35">
            Soon
          </span>
        </div>
      </section>

      <section className="glass mt-4 rounded-[26px] px-6 py-12 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/70 text-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.5 13.9 9l6.6 1.9-6.6 1.9L12 19.4l-1.9-6.6L3.5 10.9 10.1 9 12 2.5Z" />
          </svg>
        </span>
        <h2 className="mt-4 text-lg font-bold">Your feed is warming up</h2>
        <p className="mx-auto mt-1.5 max-w-xs text-sm leading-relaxed text-muted">
          Posts from your circle will appear here. Posting arrives in the next
          step.
        </p>
      </section>
    </AppShell>
  );
}
