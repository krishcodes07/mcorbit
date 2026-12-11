"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight, RefreshCw } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { BrandMark } from "@/components/BrandMark";
import { CopyIpButton } from "@/components/CopyIpButton";
import { SERVER_CONFIG } from "@/lib/server-config";
import type { UseServerStatusResult } from "@/components/useServerStatus";

interface HeroSectionProps {
  serverStatus: UseServerStatusResult;
}

export function HeroSection({ serverStatus }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const { data, loading, refresh } = serverStatus;

  const statusTone = loading
    ? "bg-[#C7A652]"
    : data?.status === "online"
      ? "bg-[#8BE04E]"
      : data?.status === "offline"
        ? "bg-[#E05A4E]"
        : "bg-[#7F8C81]";

  const statusText = loading
    ? "Checking status"
    : data?.status === "online"
      ? "Online"
      : data?.status === "offline"
        ? "Server Offline"
        : "Status Unavailable";

  const playersLabel =
    !loading && data?.online && data.players.online !== null
      ? data.players.max !== null
        ? `${data.players.online} / ${data.players.max} online`
        : `${data.players.online} online`
      : null;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[660px] items-end overflow-hidden border-b border-[#263329] bg-[#0B0F0D] pt-24 pb-12 sm:pt-28 sm:pb-14 lg:min-h-[760px] lg:items-center lg:pb-16"
    >
      {/* Background Voxel World Key Art with restrained parallax + subtle initial settle */}
      <motion.div
        style={{ y: imageY }}
        initial={{ scale: 1.05, opacity: 0.75 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 -top-8 -bottom-8 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-world.jpg"
          alt="Twilight voxel landscape showing an elevated basalt and timber citadel overlooking a misty pine valley"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right lg:object-center"
        />
      </motion.div>

      {/* Directional Vignettes for crisp text legibility on the left half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0F0D] via-[#0B0F0D]/82 to-[#0B0F0D]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F0D] via-transparent to-[#0B0F0D]/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#D6F5A3]"
          >
            <span className="inline-block h-1.5 w-1.5 bg-[#8BE04E]" aria-hidden="true" />
            <span>The Next Chapter of Multiplayer</span>
          </motion.p>

          <h1 className="font-display mt-4 text-[clamp(3.25rem,7.2vw,5.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#F3F5EF]">
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Your World.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Your Rules.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.19, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[#8BE04E]"
            >
              Your Orbit.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#D0D7D1] sm:text-lg"
          >
            {SERVER_CONFIG.description}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.31, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.div whileTap={{ scale: 0.98 }} transition={{ duration: 0.1 }}>
              <Link
                href="/#join"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[4px] bg-[#8BE04E] px-6 text-sm font-semibold text-[#0B0F0D] transition-colors duration-150 hover:bg-[#9CE865]"
              >
                <span>Play MCOrbit</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div whileTap={{ scale: 0.98 }} transition={{ duration: 0.1 }}>
              <a
                href={SERVER_CONFIG.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] border border-[#354739] bg-[#121914]/90 px-6 text-sm font-medium text-[#F3F5EF] transition-[background-color,border-color] duration-150 hover:border-[#8BE04E]/60 hover:bg-[#18221B]"
              >
                <span>Join Discord</span>
                <ArrowUpRight className="h-4 w-4 text-[#8BE04E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          {/* Server Connection Console */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.37, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 max-w-xl rounded-[4px] border border-[#263329] bg-[#121914]/95 p-3.5 sm:p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 min-w-0">
                {data?.icon ? (
                  <Image
                    src={data.icon}
                    alt="MCOrbit server icon"
                    width={36}
                    height={36}
                    unoptimized
                    className="h-9 w-9 shrink-0 rounded-[2px] border border-[#263329] [image-rendering:pixelated]"
                  />
                ) : (
                  <BrandMark className="h-9 w-9" size={36} priority />
                )}

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block h-2 w-2 shrink-0 rounded-full ${statusTone}`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-[#929D94]">
                      {statusText}
                    </span>
                    {playersLabel && (
                      <>
                        <span className="text-[#354739]" aria-hidden="true">
                          /
                        </span>
                        <span className="font-mono text-xs font-medium tabular-nums text-[#D6F5A3]">
                          {playersLabel}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-0.5 truncate font-mono text-sm font-medium text-[#F3F5EF] sm:text-base">
                    {SERVER_CONFIG.ip}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CopyIpButton variant="subtle" className="w-full sm:w-auto" />
                <motion.button
                  type="button"
                  onClick={refresh}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Refresh live server status"
                  title="Refresh server status"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#263329] bg-[#0B0F0D] text-[#929D94] transition-colors duration-150 hover:border-[#354739] hover:text-[#F3F5EF] cursor-pointer"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </div>

            {data?.version && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#263329] pt-2.5 text-xs text-[#929D94]">
                <span>
                  Detected Version:{" "}
                  <strong className="font-mono font-medium text-[#F3F5EF]">
                    {data.version}
                  </strong>
                </span>
                <span className="font-mono text-[11px] text-[#7F8C81]">
                  Java Edition
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
