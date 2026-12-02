import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Reels" };

export default async function ReelsPage() {
  if (!(await getCurrentUser())) redirect("/signin");

  return (
    <AppShell>
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          Short videos
        </p>
        <h1 className="mt-1 text-[22px] font-extrabold tracking-tight">Reels</h1>
      </header>

      <section className="glass mt-4 rounded-[28px] p-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2a2140] via-[#5b3d8f] to-[#ff5c8a]">
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-5 pt-16">
            <p className="text-sm font-bold text-white">Reels are coming soon</p>
            <p className="mt-1 text-xs leading-relaxed text-white/75">
              Short videos from your circle will play here.
            </p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
