"use client";

import { ArrowUpRight, Hash, ShieldCheck, Users } from "lucide-react";
import { motion } from "motion/react";
import { BrandMark } from "@/components/BrandMark";
import { SERVER_CONFIG } from "@/lib/server-config";

const DISCORD_CHANNELS = [
  { name: "announcements", detail: "Server updates, resets & patch notes" },
  { name: "survival-smp", detail: "Find build partners & trade coordinates" },
  { name: "lifesteal-pvp", detail: "Rivalries, alliances & PvP talk" },
  { name: "support-tickets", detail: "Report players or get connection help" },
] as const;

export function DiscordSection() {
  return (
    <section
      id="discord"
      className="relative overflow-hidden border-b border-[#263329] bg-[#0B0F0D] bg-voxel-grid py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0F0D] via-transparent to-[#0B0F0D]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 rounded-[4px] border border-[#263329] bg-[#121914] p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14"
        >
          {/* Left Community Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8BE04E]">
              Official Community Hub
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.5rem,4.6vw,3.75rem)] font-bold uppercase leading-[0.96] tracking-[-0.015em] text-[#F3F5EF]">
              The adventure is
              <br />
              better together.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#929D94] sm:text-lg">
              Meet other players, find teammates, stay updated with server announcements
              and become part of the MCOrbit community.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                href={SERVER_CONFIG.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[4px] bg-[#8BE04E] px-6 text-sm font-semibold text-[#0B0F0D] transition-colors duration-150 hover:bg-[#9CE865]"
              >
                <span>Join Our Discord</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} aria-hidden="true" />
              </motion.a>

              <span className="font-mono text-xs text-[#929D94]">
                {SERVER_CONFIG.discordHandle}
              </span>
            </div>
          </div>

          {/* Right Authentic Discord Hub Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-[4px] border border-[#263329] bg-[#0B0F0D] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#263329] pb-4">
                <div className="flex items-center gap-3">
                  <BrandMark className="h-11 w-11" size={48} />
                  <div>
                    <p className="font-display text-xl font-bold uppercase text-[#F3F5EF]">
                      MCOrbit SMP
                    </p>
                    <p className="font-mono text-xs text-[#8BE04E]">
                      Official Discord Server
                    </p>
                  </div>
                </div>
                <Users className="h-4 w-4 text-[#7F8C81]" strokeWidth={1.75} aria-hidden="true" />
              </div>

              <ul className="mt-4 divide-y divide-[#263329]">
                {DISCORD_CHANNELS.map((ch, idx) => (
                  <motion.li
                    key={ch.name}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.34,
                      delay: 0.1 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-3 py-3 first:pt-1 last:pb-1"
                  >
                    <Hash
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8BE04E]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs font-medium text-[#F3F5EF]">
                        {ch.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#929D94]">{ch.detail}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-4 flex items-center gap-2 border-t border-[#263329] pt-4 text-xs text-[#929D94]">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[#8BE04E]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Direct staff support, event schedules & player reports</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
