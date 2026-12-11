import { SERVER_CONFIG } from "@/lib/server-config";

export interface ServerStatusResponse {
  online: boolean;
  status: "online" | "offline" | "unavailable";
  host: string;
  port: number;
  players: {
    online: number | null;
    max: number | null;
  };
  version: string | null;
  motd: string | null;
  icon: string | null;
  checkedAt: string;
  source: "mcstatus.io" | "mcsrvstat.us" | "fallback";
}

interface CacheEntry {
  data: ServerStatusResponse;
  expiresAt: number;
}

const CACHE_TTL_MS = 45_000;
let memoryCache: CacheEntry | null = null;

async function fetchFromMcStatus(host: string): Promise<ServerStatusResponse | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(
      `https://api.mcstatus.io/v2/status/java/${encodeURIComponent(host)}`,
      {
        signal: controller.signal,
        headers: { Accept: "application/json" },
        cache: "no-store",
      }
    );

    if (!res.ok) return null;
    const json = await res.json();

    const online = Boolean(json?.online);
    const versionClean =
      typeof json?.version?.name_clean === "string"
        ? json.version.name_clean.trim()
        : null;
    const motdClean =
      typeof json?.motd?.clean === "string" ? json.motd.clean.trim() : null;

    return {
      online,
      status: online ? "online" : "offline",
      host,
      port: typeof json?.port === "number" ? json.port : SERVER_CONFIG.port,
      players: {
        online:
          online && typeof json?.players?.online === "number"
            ? json.players.online
            : null,
        max:
          online && typeof json?.players?.max === "number"
            ? json.players.max
            : null,
      },
      version: online && versionClean ? versionClean : null,
      motd: online && motdClean ? motdClean : null,
      icon: typeof json?.icon === "string" && json.icon.startsWith("data:image/") ? json.icon : null,
      checkedAt: new Date().toISOString(),
      source: "mcstatus.io",
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchFromMcSrvStat(host: string): Promise<ServerStatusResponse | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(
      `https://api.mcsrvstat.us/3/${encodeURIComponent(host)}`,
      {
        signal: controller.signal,
        headers: {
          Accept: "application/json",
          "User-Agent": "MCOrbit-Website/1.0 (+https://mcorbit.bond)",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) return null;
    const json = await res.json();

    const online = Boolean(json?.online);
    const versionStr =
      typeof json?.version === "string"
        ? json.version.trim()
        : typeof json?.version?.name === "string"
          ? json.version.name.trim()
          : null;
    const motdArr = Array.isArray(json?.motd?.clean) ? json.motd.clean : null;
    const motdClean = motdArr ? motdArr.join(" • ").trim() : null;

    return {
      online,
      status: online ? "online" : "offline",
      host,
      port: typeof json?.port === "number" ? json.port : SERVER_CONFIG.port,
      players: {
        online:
          online && typeof json?.players?.online === "number"
            ? json.players.online
            : null,
        max:
          online && typeof json?.players?.max === "number"
            ? json.players.max
            : null,
      },
      version: online && versionStr ? versionStr : null,
      motd: online && motdClean ? motdClean : null,
      icon: typeof json?.icon === "string" && json.icon.startsWith("data:image/") ? json.icon : null,
      checkedAt: new Date().toISOString(),
      source: "mcsrvstat.us",
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const now = Date.now();
  if (memoryCache && memoryCache.expiresAt > now) {
    return Response.json(memoryCache.data, {
      headers: {
        "Cache-Control": "public, s-maxage=45, stale-while-revalidate=90",
      },
    });
  }

  const host = SERVER_CONFIG.ip;
  const primary = await fetchFromMcStatus(host);
  const result = primary ?? (await fetchFromMcSrvStat(host));

  if (result) {
    memoryCache = {
      data: result,
      expiresAt: now + CACHE_TTL_MS,
    };
    return Response.json(result, {
      headers: {
        "Cache-Control": "public, s-maxage=45, stale-while-revalidate=90",
      },
    });
  }

  const fallback: ServerStatusResponse = {
    online: false,
    status: "unavailable",
    host,
    port: SERVER_CONFIG.port,
    players: { online: null, max: null },
    version: null,
    motd: null,
    icon: null,
    checkedAt: new Date().toISOString(),
    source: "fallback",
  };

  return Response.json(fallback, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
