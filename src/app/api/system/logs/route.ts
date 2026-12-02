import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  if (!(await getCurrentUser())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const level = new URL(request.url).searchParams.get("level");
  const where =
    level === "info" || level === "warn" || level === "error"
      ? { level }
      : {};

  const events = await prisma.systemEvent.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 60,
  });

  return NextResponse.json({
    events: events.map((event) => ({
      id: event.id,
      level: event.level,
      type: event.type,
      message: event.message,
      createdAt: event.createdAt.toISOString(),
    })),
  });
}
