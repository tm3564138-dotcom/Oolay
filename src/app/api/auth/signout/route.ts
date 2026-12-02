import { NextResponse } from "next/server";
import { destroySession, getCurrentUser } from "@/lib/auth";
import { logEvent } from "@/lib/events";

export async function POST() {
  const user = await getCurrentUser();
  await destroySession();

  if (user) {
    await logEvent("info", "user.signout", `@${user.username} signed out`);
  }

  return NextResponse.json({ ok: true });
}
