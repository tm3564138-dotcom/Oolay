type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function Logo({ tone = "dark", className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-white shadow-lg shadow-brand/25">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="8.5" cy="9" r="3" fill="currentColor" opacity="0.95" />
          <path
            d="M3.5 18c0-2.2 1.8-4 4-4h2c2.2 0 4 1.8 4 4v.6a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V18Z"
            fill="currentColor"
            opacity="0.7"
          />
          <circle cx="17.5" cy="8" r="2.2" fill="currentColor" opacity="0.6" />
          <path
            d="M14.5 14.6c.6-.4 1.3-.6 2-.6 2.2 0 4 1.8 4 4v.6a1 1 0 0 1-1 1h-3.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      </span>
      <span
        className={`text-xl font-extrabold tracking-tight ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        VOLOUR
      </span>
    </span>
  );
}
