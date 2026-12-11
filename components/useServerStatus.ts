"use client";

import { useCallback, useEffect, useState } from "react";
import type { ServerStatusResponse } from "@/app/api/server-status/route";
import { SERVER_CONFIG } from "@/lib/server-config";

export interface UseServerStatusResult {
  data: ServerStatusResponse | null;
  loading: boolean;
  refresh: () => void;
}

function buildFallbackStatus(): ServerStatusResponse {
  return {
    online: false,
    status: "unavailable",
    host: SERVER_CONFIG.ip,
    port: SERVER_CONFIG.port,
    players: { online: null, max: null },
    version: null,
    motd: null,
    icon: null,
    checkedAt: new Date().toISOString(),
    source: "fallback",
  };
}

async function queryServerStatus(signal?: AbortSignal): Promise<ServerStatusResponse> {
  const res = await fetch("/api/server-status", {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("Status request failed");
  return res.json();
}

export function useServerStatus(): UseServerStatusResult {
  const [data, setData] = useState<ServerStatusResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const load = () => {
      queryServerStatus(controller.signal)
        .then((json) => {
          if (!active) return;
          setData(json);
          setLoading(false);
        })
        .catch((err: unknown) => {
          if (!active || (err as Error)?.name === "AbortError") return;
          setData(buildFallbackStatus());
          setLoading(false);
        });
    };

    load();
    const interval = setInterval(load, 60_000);

    return () => {
      active = false;
      controller.abort();
      clearInterval(interval);
    };
  }, []);

  const refresh = useCallback(() => {
    setLoading(true);
    queryServerStatus()
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => {
        setData(buildFallbackStatus());
        setLoading(false);
      });
  }, []);

  return { data, loading, refresh };
}
