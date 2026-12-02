"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FieldErrors } from "@/lib/validation";

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-muted/60 focus:ring-4";

function fieldClass(hasError: boolean) {
  return `${inputBase} ${
    hasError
      ? "border-accent/60 focus:border-accent focus:ring-accent/15"
      : "border-line focus:border-brand focus:ring-brand/15"
  }`;
}

export function SignUpForm() {
  const router = useRouter();
  const [values, setValues] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);

  function update(field: keyof typeof values, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    setErrors({});

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setErrors(data.errors ?? {});
        setMessage(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      router.replace("/feed");
      router.refresh();
    } catch {
      setMessage("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
      {message ? (
        <p
          role="alert"
          className="rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 text-sm font-medium text-accent"
        >
          {message}
        </p>
      ) : null}

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Su Myat"
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          className={fieldClass(Boolean(errors.name))}
        />
        {errors.name ? <p className="mt-1.5 text-xs font-medium text-accent">{errors.name}</p> : null}
      </div>

      <div>
        <label htmlFor="username" className="mb-1.5 block text-sm font-semibold text-ink">
          Username
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-muted">
            @
          </span>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="sumyat"
            value={values.username}
            onChange={(event) => update("username", event.target.value)}
            aria-invalid={Boolean(errors.username)}
            className={`${fieldClass(Boolean(errors.username))} pl-9`}
          />
        </div>
        {errors.username ? (
          <p className="mt-1.5 text-xs font-medium text-accent">{errors.username}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          placeholder="you@example.com"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          aria-invalid={Boolean(errors.email)}
          className={fieldClass(Boolean(errors.email))}
        />
        {errors.email ? <p className="mt-1.5 text-xs font-medium text-accent">{errors.email}</p> : null}
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-ink">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={values.password}
            onChange={(event) => update("password", event.target.value)}
            aria-invalid={Boolean(errors.password)}
            className={`${fieldClass(Boolean(errors.password))} pr-12`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-semibold text-muted transition hover:text-ink"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {errors.password ? (
          <p className="mt-1.5 text-xs font-medium text-accent">{errors.password}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-accent px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Creating your account…
          </>
        ) : (
          "Create account"
        )}
      </button>

      <p className="pt-1 text-center text-xs leading-relaxed text-muted">
        By joining you agree to keep VOLOUR a kind place for everyone.
      </p>
    </form>
  );
}
