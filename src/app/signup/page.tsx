import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Create your account" };

export default async function SignUpPage() {
  if (await getCurrentUser()) redirect("/feed");

  return (
    <AuthShell>
      <h1 className="text-3xl font-extrabold tracking-tight">
        Create your account
      </h1>
      <p className="mt-2 text-sm text-muted">
        Join VOLOUR and start sharing with your circle.
      </p>

      <SignUpForm />

      <p className="mt-6 text-sm text-muted">
        Already on VOLOUR?{" "}
        <Link href="/signin" className="font-semibold text-brand hover:text-ink">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
