import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/Avatar";
import { Logo } from "@/components/Logo";
import { SignOutButton } from "@/components/SignOutButton";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/signin");

  const firstName = user.name.split(/\s+/)[0] ?? user.name;
  const memberSince = new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(user.createdAt);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line/70 bg-page/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <Logo />
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-semibold text-muted sm:block">
              {user.name}
            </span>
            <Avatar name={user.name} size={36} />
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-20 pt-6">
        <section className="rounded-3xl bg-gradient-to-br from-brand to-accent p-px shadow-xl shadow-brand/10">
          <div className="rounded-[calc(1.5rem-1px)] bg-white px-6 py-7 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              You&apos;re in
            </p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Welcome, {firstName}.
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              @{user.username} · Joined {memberSince}
            </p>
          </div>
        </section>

        <section className="mt-5 rounded-3xl border border-line bg-white p-5">
          <div className="flex gap-3">
            <Avatar name={user.name} size={44} />
            <div className="min-w-0 flex-1">
              <div className="rounded-2xl border border-line bg-page/60 px-4 py-3 text-[15px] text-muted">
                What&apos;s on your mind, {firstName}?
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-xs text-muted">Posting is coming soon.</p>
                <span className="cursor-not-allowed rounded-full bg-brand/35 px-5 py-2 text-sm font-bold text-white">
                  Post
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-3xl border border-dashed border-line bg-white/70 px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5 13.9 9l6.6 1.9-6.6 1.9L12 19.4l-1.9-6.6L3.5 10.9 10.1 9 12 2.5Z" />
            </svg>
          </span>
          <h2 className="mt-5 text-lg font-bold">Your feed is waiting</h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted">
            Once posting arrives, your circle&apos;s moments will show up here. Your
            account is ready — that&apos;s the hard part done.
          </p>
        </section>
      </main>
    </div>
  );
}
