"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  paths: string[];
};

const items: NavItem[] = [
  {
    href: "/feed",
    label: "Home",
    paths: [
      "M4 11.2 12 4l8 7.2V19a1.5 1.5 0 0 1-1.5 1.5H14v-5.5h-4v5.5H5.5A1.5 1.5 0 0 1 4 19v-7.8Z",
    ],
  },
  {
    href: "/reels",
    label: "Reels",
    paths: [
      "M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 1 17 20H7a2.5 2.5 0 0 1-2.5-2.5v-11Z",
      "m10.2 9.3 4.6 2.7-4.6 2.7V9.3Z",
    ],
  },
  {
    href: "/market",
    label: "Market",
    paths: [
      "M6.2 8h11.6l-.9 11a1.5 1.5 0 0 1-1.5 1.4H8.6a1.5 1.5 0 0 1-1.5-1.4L6.2 8Z",
      "M9 10V6.5a3 3 0 0 1 6 0V10",
    ],
  },
  {
    href: "/wallet",
    label: "Wallet",
    paths: [
      "M4 8.5A2.5 2.5 0 0 1 6.5 6H18a2 2 0 0 1 2 2v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17V8.5Z",
      "M16 12.5h4",
    ],
  },
  {
    href: "/profile",
    label: "Profile",
    paths: [
      "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
      "M4.5 20c0-3.2 3.2-5.3 7.5-5.3s7.5 2.1 7.5 5.3",
    ],
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
      <div className="glass flex w-full max-w-[440px] items-center gap-1 rounded-full p-1.5">
        {items.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`flex h-14 flex-1 flex-col items-center justify-center gap-1 rounded-full transition ${
                active
                  ? "bg-ink text-white shadow-lg shadow-ink/20"
                  : "text-ink/50 hover:bg-white/55 hover:text-ink"
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {item.paths.map((d) => (
                  <path key={d} d={d} />
                ))}
              </svg>
              <span className="text-[9px] font-bold uppercase tracking-[0.08em]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
