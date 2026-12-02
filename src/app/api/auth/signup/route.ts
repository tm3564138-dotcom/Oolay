import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { createSession, publicUserSelect } from "@/lib/auth";
import { logEvent } from "@/lib/events";
import { prisma } from "@/lib/prisma";
import { validateSignUp } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const { errors, values } = validateSignUp(
    (body ?? {}) as Record<string, unknown>,
  );

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { message: "Please check the highlighted fields.", errors },
      { status: 400 },
    );
  }

  const existing = await prisma.user.findFirst({
    where: { OR: [{ email: values.email }, { username: values.username }] },
    select: { email: true, username: true },
  });

  if (existing) {
    const fieldErrors: Record<string, string> = {};
    if (existing.email === values.email) {
      fieldErrors.email = "An account with this email already exists.";
    }
    if (existing.username === values.username) {
      fieldErrors.username = "That username is already taken.";
    }
    return NextResponse.json(
      { message: "Please check the highlighted fields.", errors: fieldErrors },
      { status: 409 },
    );
  }

  try {
    const passwordHash = await bcrypt.hash(values.password, 10);
    const user = await prisma.user.create({
      data: {
        name: values.name,
        username: values.username,
        email: values.email,
        passwordHash,
      },
      select: publicUserSelect,
    });

    await createSession(user.id);
    await logEvent("info", "user.signup", `New account @${user.username}`);

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { message: "That email or username is already in use." },
        { status: 409 },
      );
    }
    console.error("Sign up failed", error);
    return NextResponse.json(
      { message: "We couldn't create your account. Please try again." },
      { status: 500 },
    );
  }
}
