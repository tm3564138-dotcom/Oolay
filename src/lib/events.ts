import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

type Level = "info" | "warn" | "error";

export async function logEvent(
  level: Level,
  type: string,
  message: string,
  meta?: Record<string, unknown>,
) {
  try {
    await prisma.systemEvent.create({
      data: {
        level,
        type,
        message,
        ...(meta ? { meta: meta as Prisma.InputJsonValue } : {}),
      },
    });
  } catch (error) {
    console.error("Failed to write system event", error);
  }
}
