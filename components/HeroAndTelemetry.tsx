"use client";

import { useServerStatus } from "@/components/useServerStatus";
import { HeroSection } from "@/components/HeroSection";
import { ServerInfoStrip } from "@/components/ServerInfoStrip";

export function HeroAndTelemetry() {
  const serverStatus = useServerStatus();

  return (
    <>
      <HeroSection serverStatus={serverStatus} />
      <ServerInfoStrip serverStatus={serverStatus} />
    </>
  );
}
