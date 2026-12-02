import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignInForm } from "@/components/auth/SignInForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage() {
  if (await getCurrentUser()) redirect("/feed");

  return (
    <AuthShell>
      <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">
        Sign in to pick up where your circle left off.
      </p>

      <SignInForm />

      <p className="mt-6 text-sm text-muted">
        New to VOLOUR?{" "}
        <Link href="/signup" className="font-semibold text-brand hover:text-ink">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
