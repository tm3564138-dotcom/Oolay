"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/services", label: "Services" },
  { href: "/health-status", label: "Health" },
  { href: "/logs", label: "Logs" },
  { href: "/container-manager", label: "Containers" },
  { href: "/network-overview", label: "Network" },
  { href: "/environment-variables", label: "Env vars" },
  { href: "/settings", label: "Settings" },
];

export function SystemTabs() {
  const pathname = usePathname();

  return (
    <div className="-mx-4 mt-5 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
      <div className="flex w-max gap-1.5">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                active
                  ? "bg-ink text-white shadow-lg shadow-ink/20"
                  : "glass text-ink/55 hover:text-ink"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
