export type ServiceStatus = "running" | "degraded" | "unreachable";

export type SystemSnapshot = {
  generatedAt: string;
  uptimeSeconds: number;
  memory: {
    rss: number;
    heapUsed: number;
    heapTotal: number;
    total: number;
    free: number;
  };
  cpu: { load1: number; load5: number; load15: number; cores: number };
  db: {
    ok: boolean;
    latencyMs: number | null;
    connections: number | null;
    sizeBytes: number | null;
  };
  counts: { users: number; events24h: number };
  services: {
    name: string;
    kind: string;
    status: ServiceStatus;
    port: string;
    detail: string;
    image: string;
  }[];
  env: { name: string; set: boolean }[];
  runtime: { node: string; platform: string; hostname: string };
};

export type SystemEventDto = {
  id: string;
  level: string;
  type: string;
  message: string;
  createdAt: string;
};
