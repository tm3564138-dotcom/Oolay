import os from "node:os";
import { prisma } from "@/lib/prisma";
import type { SystemSnapshot } from "@/lib/system-types";

// Only names are ever read — values are never returned or displayed.
const TRACKED_ENV = [
  "NODE_ENV",
  "DATABASE_URL",
  "AUTH_SECRET",
  "BASE44_PREVIEW_MODE",
  "BASE44_PUBLIC_HOST_SUFFIX",
  "BASE44_SANDBOX_HOST_DOMAIN",
  "RENDER_SERVICE_ID",
];

export async function getSystemSnapshot(): Promise<SystemSnapshot> {
  const db: SystemSnapshot["db"] = {
    ok: false,
    latencyMs: null,
    connections: null,
    sizeBytes: null,
  };

  const startedAt = Date.now();
  try {
    await prisma.$queryRaw`select 1`;
    db.ok = true;
    db.latencyMs = Date.now() - startedAt;

    const connections = await prisma.$queryRaw<
      { count: number }[]
    >`select count(*)::int as count from pg_stat_activity where datname = current_database()`;
    db.connections = connections[0]?.count ?? null;

    const size = await prisma.$queryRaw<
      { size: bigint }[]
    >`select pg_database_size(current_database())::bigint as size`;
    db.sizeBytes = size[0] ? Number(size[0].size) : null;
  } catch (error) {
    console.error("System snapshot: database check failed", error);
  }

  let users = 0;
  let events24h = 0;
  if (db.ok) {
    try {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
      [users, events24h] = await Promise.all([
        prisma.user.count(),
        prisma.systemEvent.count({ where: { createdAt: { gte: since } } }),
      ]);
    } catch (error) {
      console.error("System snapshot: count failed", error);
    }
  }

  const memory = process.memoryUsage();
  const load = os.loadavg();

  return {
    generatedAt: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    memory: {
      rss: memory.rss,
      heapUsed: memory.heapUsed,
      heapTotal: memory.heapTotal,
      total: os.totalmem(),
      free: os.freemem(),
    },
    cpu: {
      load1: load[0],
      load5: load[1],
      load15: load[2],
      cores: os.cpus().length,
    },
    db,
    counts: { users, events24h },
    services: [
      {
        name: "web",
        kind: "Next.js app",
        status: "running",
        port: "3000",
        detail: `Node ${process.version}`,
        image: "node:22",
      },
      {
        name: "db",
        kind: "PostgreSQL 16",
        status: db.ok ? "running" : "unreachable",
        port: "5432 (internal)",
        detail: db.ok ? `${db.latencyMs} ms query` : "No response",
        image: "postgres:16-alpine",
      },
    ],
    env: TRACKED_ENV.map((name) => ({
      name,
      set: Boolean(process.env[name]),
    })),
    runtime: {
      node: process.version,
      platform: `${os.platform()} ${os.arch()}`,
      hostname: os.hostname(),
    },
  };
}

export function safeDatabaseInfo() {
  try {
    const url = new URL(process.env.DATABASE_URL ?? "");
    return {
      host: url.hostname,
      port: url.port || "5432",
      database: url.pathname.replace(/^\//, ""),
      user: url.username,
    };
  } catch {
    return null;
  }
}
