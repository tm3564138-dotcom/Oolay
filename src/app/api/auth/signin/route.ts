import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/auth";
import { logEvent } from "@/lib/events";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const payload = (body ?? {}) as Record<string, unknown>;
  const identifier =
    typeof payload.identifier === "string"
      ? payload.identifier.trim().toLowerCase()
      : "";
  const password = typeof payload.password === "string" ? payload.password : "";

  if (!identifier || !password) {
    return NextResponse.json(
      { message: "Enter your email or username and your password." },
      { status: 400 },
    );
  }

  const user = await prisma.user.findFirst({
    where: { OR: [{ email: identifier }, { username: identifier }] },
  });

  const passwordMatches = user
    ? await bcrypt.compare(password, user.passwordHash)
    : false;

  if (!user || !passwordMatches) {
    await logEvent("warn", "user.signin_failed", "Failed sign-in attempt");
    return NextResponse.json(
      { message: "That email or username and password don't match." },
      { status: 401 },
    );
  }

  await createSession(user.id);
  await logEvent("info", "user.signin", `@${user.username} signed in`);

  return NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      bio: user.bio,
      createdAt: user.createdAt,
    },
  });
}
