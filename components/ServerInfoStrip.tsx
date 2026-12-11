"use client";

import { motion } from "motion/react";
import { GAME_MODES, SERVER_CONFIG } from "@/lib/server-config";
import type { UseServerStatusResult } from "@/components/useServerStatus";

interface ServerInfoStripProps {
  serverStatus: UseServerStatusResult;
}

export function ServerInfoStrip({ serverStatus }: ServerInfoStripProps) {
  const { data, loading } = serverStatus;

  const statusDisplay = loading
    ? "Checking..."
    : data?.status === "online"
      ? "Online"
      : data?.status === "offline"
        ? "Offline"
        : "Unavailable";

  const statusColor = loading
    ? "text-[#C7A652]"
    : data?.status === "online"
      ? "text-[#8BE04E]"
      : data?.status === "offline"
        ? "text-[#E05A4E]"
        : "text-[#929D94]";

  const playersDisplay = loading
    ? "Checking..."
    : data?.online && data.players.online !== null
      ? data.players.max !== null
        ? `${data.players.online} / ${data.players.max}`
        : `${data.players.online}`
      : data?.status === "offline"
        ? "0 online"
        : "Unavailable";

  const versionDisplay = loading
    ? "Detecting..."
    : data?.version ?? SERVER_CONFIG.supportedVersionsFallback;

  const modesList = GAME_MODES.map((m) => m.name).join(" · ");

  const items = [
    {
      label: "Server Status",
      value: (
        <span className={`flex items-center gap-2 font-mono text-base font-medium ${statusColor}`}>
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              loading
                ? "bg-[#C7A652]"
                : data?.status === "online"
                  ? "bg-[#8BE04E]"
                  : data?.status === "offline"
                    ? "bg-[#E05A4E]"
                    : "bg-[#7F8C81]"
            }`}
            aria-hidden="true"
          />
          <span>{statusDisplay}</span>
        </span>
      ),
      cellClass: "py-5 sm:pr-6 lg:py-6",
    },
    {
      label: "Players Online",
      value: (
        <span className="font-mono text-base font-medium tabular-nums text-[#F3F5EF]">
          {playersDisplay}
        </span>
      ),
      cellClass: "py-5 sm:border-l sm:border-[#263329] sm:pl-6 lg:px-6 lg:py-6",
    },
    {
      label: "Supported Version",
      value: (
        <span className="font-mono text-base font-medium text-[#F3F5EF]">
          {versionDisplay}
        </span>
      ),
      cellClass: "py-5 sm:border-t sm:border-[#263329] sm:pr-6 lg:border-t-0 lg:px-6 lg:py-6",
    },
    {
      label: "Game Modes",
      value: (
        <span className="text-sm font-medium text-[#D6F5A3]">
          {modesList}
        </span>
      ),
      cellClass: "py-5 sm:border-l sm:border-t sm:border-[#263329] sm:pl-6 lg:border-t-0 lg:pl-6 lg:py-6",
    },
  ];

  return (
    <section
      aria-label="Live server telemetry"
      className="border-b border-[#263329] bg-[#121914]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <dl className="grid grid-cols-1 divide-y divide-[#263329] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {items.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={item.cellClass}
            >
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#7F8C81]">
                {item.label}
              </dt>
              <dd className="mt-1.5">{item.value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
