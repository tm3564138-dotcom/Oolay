import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/Avatar";
import { SignOutButton } from "@/components/SignOutButton";
import { AppShell } from "@/components/app/AppShell";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Profile" };

const stats = [
  { label: "Posts", value: 0 },
  { label: "Followers", value: 0 },
  { label: "Following", value: 0 },
];

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/signin");

  const memberSince = new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(user.createdAt);

  return (
    <AppShell>
      <h1 className="text-[22px] font-extrabold tracking-tight">Profile</h1>

      <section className="mt-4">
        <div className="h-32 rounded-[28px] bg-gradient-to-br from-brand via-[#a86bff] to-accent" />
        <div className="glass -mt-12 mx-2 rounded-[26px] px-5 pb-5">
          <div className="-mt-9 flex items-end justify-between">
            <Avatar
              name={user.name}
              size={78}
              className="ring-4 ring-white/90"
            />
            <SignOutButton />
          </div>

          <h2 className="mt-3 text-xl font-extrabold leading-tight">
            {user.name}
          </h2>
          <p className="text-sm text-muted">@{user.username}</p>
          <p className="mt-2 text-xs text-ink/50">Joined {memberSince}</p>

          <div className="mt-4 grid grid-cols-3 divide-x divide-white/60 rounded-2xl bg-white/50 py-3 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-base font-extrabold">{stat.value}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-ink/45">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold">Posts</h3>
          <span className="text-[11px] font-semibold text-ink/40">0</span>
        </div>
        <div className="glass mt-3 rounded-[26px] px-6 py-12 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white/70 text-brand">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="4" width="16" height="16" rx="4" />
              <path d="M12 8.5v7M8.5 12h7" />
            </svg>
          </span>
          <p className="mt-4 text-sm text-muted">
            Your first post will live here.
          </p>
        </div>
      </section>

      <Link
        href="/dashboard"
        className="glass mt-4 flex items-center justify-between rounded-[22px] px-5 py-4 transition hover:bg-white/65"
      >
        <div>
          <p className="text-sm font-bold">System console</p>
          <p className="mt-0.5 text-xs text-muted">
            Services, logs, health and network
          </p>
        </div>
        <span className="text-ink/35">→</span>
      </Link>
    </AppShell>
  );
}
