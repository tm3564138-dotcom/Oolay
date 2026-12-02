import Link from "next/link";
import { Logo } from "@/components/Logo";

const highlights = [
  "A calm feed built for real conversations",
  "Follow the people you actually care about",
  "Your profile, your rules — private by default",
];

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-[#100e1c] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-brand/40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-accent/30 blur-3xl"
        />

        <Link href="/" className="relative w-fit">
          <Logo tone="light" />
        </Link>

        <div className="relative max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
            VOLOUR
          </p>
          <h2 className="mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight">
            Find your people.
            <br />
            Share your moments.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/60">
            A small, friendly social space — no noise, no algorithm chasing your
            attention.
          </p>

          <ul className="mt-8 space-y-3.5 text-sm text-white/80">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10">
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path
                      d="m2.5 6.2 2.2 2.2 4.8-4.8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-white/35">
          © {new Date().getFullYear()} VOLOUR. Made for your circle.
        </p>
      </aside>

      <main className="flex flex-col justify-center bg-white px-5 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-[420px]">
          <div className="mb-10 lg:hidden">
            <Link href="/">
              <Logo />
            </Link>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
