import Link from "next/link";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/Avatar";
import { Logo } from "@/components/Logo";
import { getCurrentUser } from "@/lib/auth";

const features = [
  {
    title: "A feed that respects you",
    body: "Chronological and quiet — no engagement tricks, no noise.",
    path: "M12 20.5s-7-4.3-7-9.2A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 3.3c0 4.9-7 9.2-7 9.2Z",
  },
  {
    title: "Private by default",
    body: "You choose who gets to see your moments.",
    path: "M12 3a4 4 0 0 0-4 4v2H6.5A1.5 1.5 0 0 0 5 10.5v9A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 17.5 9H16V7a4 4 0 0 0-4-4Zm-2 6V7a2 2 0 1 1 4 0v2h-4Z",
  },
  {
    title: "Real people",
    body: "Follow friends, not brands shouting for attention.",
    path: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7 1a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6ZM2.5 19.5c0-3 2.5-5 6.5-5s6.5 2 6.5 5v.5H2.5v-.5Zm14.2-4.4c2.8.3 4.8 2 4.8 4.4v.5h-4.2v-.5c0-1.6-.2-3.1-.6-4.4Z",
  },
];

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect("/feed");

  return (
    <div className="app-bg min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <Logo />
        <nav className="flex items-center gap-1.5">
          <Link
            href="/signin"
            className="rounded-full px-4 py-2 text-sm font-semibold text-ink/60 transition hover:text-ink"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-ink/15 transition hover:bg-ink/90"
          >
            Get started
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-16">
        <section className="mx-auto max-w-2xl pt-10 text-center sm:pt-16">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Now in early access
          </span>
          <h1 className="mt-6 text-[44px] font-extrabold leading-[1.03] tracking-tight sm:text-6xl">
            Your circle,
            <br />
            <span className="text-gradient">closer than ever.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/60 sm:text-lg">
            VOLOUR is a calm social space to share everyday moments with the
            people who matter — no noise, no endless scroll.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="w-full rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-ink/20 transition hover:bg-ink/90 sm:w-auto"
            >
              Create your account
            </Link>
            <Link
              href="/signin"
              className="glass w-full rounded-full px-7 py-3.5 text-sm font-bold text-ink transition hover:bg-white/70 sm:w-auto"
            >
              I already have one
            </Link>
          </div>
        </section>

        <section className="mx-auto mt-14 max-w-sm">
          <div className="glass rounded-[32px] p-2">
            <div className="rounded-[26px] bg-white/70 p-4">
              <div className="flex items-center gap-3">
                <Avatar name="Su Myat" size={42} />
                <div>
                  <p className="text-sm font-bold">Su Myat</p>
                  <p className="text-xs text-muted">@sumyat · just now</p>
                </div>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed">
                First coffee of the rainy season. The city smells like wet
                jasmine. ☕
              </p>
              <div className="mt-4 h-44 rounded-2xl bg-[linear-gradient(135deg,#7c5cff_0%,#a86bff_45%,#ff5c8a_100%)]" />
              <div className="mt-4 flex items-center gap-5 text-sm font-semibold text-ink/45">
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 20.5s-7-4.3-7-9.2A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 3.3c0 4.9-7 9.2-7 9.2Z" />
                  </svg>
                  24
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M21 12a8 8 0 0 1-11.6 7.2L4 20l.9-4.6A8 8 0 1 1 21 12Z" strokeLinejoin="round" />
                  </svg>
                  6
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 15V4m0 0L8 8m4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Share
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-3 pb-16 sm:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="glass rounded-[24px] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/70 text-brand">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={feature.path} />
                </svg>
              </span>
              <h2 className="mt-4 text-base font-bold">{feature.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {feature.body}
              </p>
            </div>
          ))}
        </section>
      </main>

      <footer className="pb-10 text-center text-xs text-ink/40">
        © {new Date().getFullYear()} VOLOUR
      </footer>
    </div>
  );
}
