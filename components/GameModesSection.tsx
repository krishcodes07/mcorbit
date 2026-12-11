"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { GAME_MODES, type GameModeConfig, SERVER_CONFIG } from "@/lib/server-config";

export function GameModesSection() {
  const [selectedMode, setSelectedMode] = useState<GameModeConfig | null>(null);

  const survival = GAME_MODES[0];
  const lifesteal = GAME_MODES[1];
  const oneblock = GAME_MODES[2];
  const parkour = GAME_MODES[3];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMode(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (selectedMode) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedMode]);

  return (
    <section
      id="modes"
      className="border-b border-[#263329] bg-[#0B0F0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 border-b border-[#263329] pb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8BE04E]">
              Four Distinct Worlds
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.5rem,4.8vw,3.75rem)] font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#F3F5EF]">
              One Server.
              <br />
              Endless Possibilities.
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-[#929D94]">
            Each mode on MCOrbit delivers a distinct pace—from long-term cooperative
            settlements to unforgiving heart-steal PvP, sky-void survival, and precision
            movement courses.
          </p>
        </motion.div>

        <div className="mt-12 space-y-12">
          {/* 1. SURVIVAL — Wide Cinematic Editorial Split */}
          <motion.article
            id={`mode-${survival.slug}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="group grid grid-cols-1 overflow-hidden rounded-[4px] border border-[#263329] bg-[#121914] transition-colors duration-200 hover:border-[#354739] lg:grid-cols-12"
          >
            <div className="relative aspect-[3/2] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={survival.image}
                alt={survival.imageAlt}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F0D]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#121914]/40"
              />
              <span className="absolute left-4 top-4 rounded-[2px] border border-[#263329] bg-[#0B0F0D]/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#D6F5A3]">
                {survival.aspectLabel}
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#7F8C81]">MODE 01</span>
                  <span className="h-2 w-2 rounded-full bg-[#8BE04E]" aria-hidden="true" />
                </div>

                <h3 className="font-display mt-3 text-4xl font-bold uppercase tracking-[-0.01em] text-[#F3F5EF]">
                  {survival.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#8BE04E]">
                  {survival.tagline}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#929D94]">
                  {survival.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#263329] pt-5 text-sm text-[#D0D7D1]">
                  {survival.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#8BE04E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedMode(survival)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#354739] bg-[#18221B] px-4 text-sm font-medium text-[#F3F5EF] transition-colors duration-150 hover:border-[#8BE04E] hover:text-[#D6F5A3] cursor-pointer"
                >
                  <span>Inspect Survival</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </motion.button>
                <Link
                  href="/#join"
                  className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-[#929D94] transition-colors hover:text-[#8BE04E]"
                >
                  How to connect
                </Link>
              </div>
            </div>
          </motion.article>

          {/* 2 & 3. LIFESTEAL & ONEBLOCK — Asymmetric Paired Showcases */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LIFESTEAL — Dark Arena Composition */}
            <motion.article
              id={`mode-${lifesteal.slug}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[4px] border border-[#263329] bg-[#121914] transition-colors duration-200 hover:border-[#354739] lg:col-span-7"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={lifesteal.image}
                  alt={lifesteal.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121914] via-[#121914]/25 to-transparent"
                />
                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="rounded-[2px] border border-[#E06D4E]/40 bg-[#0B0F0D]/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5B09D]">
                    {lifesteal.aspectLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="font-mono text-xs text-[#7F8C81]">MODE 02</span>
                  <h3 className="font-display mt-2 text-4xl font-bold uppercase tracking-[-0.01em] text-[#F3F5EF]">
                    {lifesteal.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#F09A84]">
                    {lifesteal.tagline}
                  </p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#929D94]">
                    {lifesteal.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#263329] pt-4 text-sm text-[#D0D7D1]">
                    {lifesteal.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E06D4E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#263329] pt-5">
                  <span className="font-mono text-xs text-[#929D94]">
                    PvP · Heart Gain · Alliances
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedMode(lifesteal)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#354739] bg-[#0B0F0D] px-4 text-sm font-medium text-[#F3F5EF] transition-colors duration-150 hover:border-[#E06D4E] cursor-pointer"
                  >
                    <span>Inspect Lifesteal</span>
                    <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </motion.button>
                </div>
              </div>
            </motion.article>

            {/* ONEBLOCK — Compact Void Progression Composition */}
            <motion.article
              id={`mode-${oneblock.slug}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col justify-between overflow-hidden rounded-[4px] border border-[#263329] bg-[#121914] transition-colors duration-200 hover:border-[#354739] lg:col-span-5"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#7F8C81]">MODE 03</span>
                  <span className="rounded-[2px] border border-[#263329] bg-[#0B0F0D] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#D6F5A3]">
                    {oneblock.aspectLabel}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-4xl font-bold uppercase tracking-[-0.01em] text-[#F3F5EF]">
                  {oneblock.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#D6F5A3]">
                  {oneblock.tagline}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#929D94]">
                  {oneblock.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#263329] pt-4 text-sm text-[#D0D7D1]">
                  {oneblock.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D6F5A3]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedMode(oneblock)}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#8BE04E] transition-colors hover:text-[#D6F5A3] cursor-pointer"
                  >
                    <span>Inspect OneBlock</span>
                    <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </motion.button>
                </div>
              </div>

              <div className="relative min-h-[260px] flex-1 overflow-hidden border-t border-[#263329]">
                <Image
                  src={oneblock.image}
                  alt={oneblock.imageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                />
              </div>
            </motion.article>
          </div>

          {/* 4. PARKOUR — Full-Width Panoramic Showcase */}
          <motion.article
            id={`mode-${parkour.slug}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-[4px] border border-[#263329] bg-[#121914] transition-colors duration-200 hover:border-[#354739]"
          >
            <div className="relative min-h-[380px] sm:min-h-[420px]">
              <Image
                src={parkour.image}
                alt={parkour.imageAlt}
                fill
                loading="eager"
                sizes="100vw"
                className="object-cover object-center transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0F0D]/95 via-[#0B0F0D]/75 to-[#0B0F0D]/20"
              />

              <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-between p-6 sm:min-h-[420px] sm:p-10 lg:flex-row lg:items-end">
                <div className="max-w-lg">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#7F8C81]">MODE 04</span>
                    <span className="rounded-[2px] border border-[#263329] bg-[#0B0F0D]/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#8BE04E]">
                      {parkour.aspectLabel}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-4xl font-bold uppercase tracking-[-0.01em] text-[#F3F5EF] sm:text-5xl">
                    {parkour.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#D6F5A3]">
                    {parkour.tagline}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#D0D7D1]">
                    {parkour.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-0">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedMode(parkour)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-[#8BE04E] px-5 text-sm font-semibold text-[#0B0F0D] transition-colors duration-150 hover:bg-[#9CE865] cursor-pointer"
                  >
                    <span>Inspect Parkour</span>
                    <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Mode Detail Modal — Viewport-Safe Height & Scrollable Body */}
      <AnimatePresence>
        {selectedMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F0D]/85 p-3 sm:p-6 backdrop-blur-sm"
            onClick={() => setSelectedMode(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mode-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-[4px] border border-[#354739] bg-[#121914] sm:max-h-[calc(100dvh-3rem)]"
            >
              <div className="relative h-44 w-full shrink-0 border-b border-[#263329] sm:h-52">
                <Image
                  src={selectedMode.image}
                  alt={selectedMode.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121914]/60 via-transparent to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedMode(null)}
                  aria-label="Close mode details"
                  className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#354739] bg-[#0B0F0D]/90 text-[#F3F5EF] transition-colors hover:border-[#8BE04E] cursor-pointer sm:right-4 sm:top-4"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-7">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#8BE04E]">
                  {selectedMode.aspectLabel}
                </span>
                <h3
                  id="mode-modal-title"
                  className="font-display mt-1.5 text-3xl font-bold uppercase text-[#F3F5EF]"
                >
                  {selectedMode.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929D94] sm:text-base">
                  {selectedMode.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#263329] pt-4 text-sm text-[#D0D7D1]">
                  {selectedMode.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#8BE04E]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#263329] bg-[#0B0F0D]/60 px-5 py-4 sm:px-7">
                <span className="font-mono text-xs text-[#7F8C81]">
                  IP: {SERVER_CONFIG.ip}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={SERVER_CONFIG.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[#263329] px-4 text-sm font-medium text-[#F3F5EF] transition-colors hover:border-[#354739]"
                  >
                    <span>Ask in Discord</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  <Link
                    href="/#join"
                    onClick={() => setSelectedMode(null)}
                    className="inline-flex min-h-[44px] items-center rounded-[4px] bg-[#8BE04E] px-5 text-sm font-semibold text-[#0B0F0D] transition-colors hover:bg-[#9CE865]"
                  >
                    Play Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
