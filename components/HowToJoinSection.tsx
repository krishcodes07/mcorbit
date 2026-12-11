"use client";

import { ArrowUpRight, Monitor } from "lucide-react";
import { motion } from "motion/react";
import { CopyIpButton } from "@/components/CopyIpButton";
import { JOIN_STEPS, SERVER_CONFIG } from "@/lib/server-config";

export function HowToJoinSection() {
  return (
    <section
      id="join"
      className="border-b border-[#263329] bg-[#121914] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Header & Connection Box */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8BE04E]">
              How to Join
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#F3F5EF]">
              Connect in Under a Minute.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#929D94]">
              New to multiplayer servers? Follow the four steps on the right to add
              MCOrbit to your Minecraft server list once and jump straight in whenever
              you launch the game.
            </p>

            {/* Confirmed Connection Card */}
            <div className="mt-8 rounded-[4px] border border-[#263329] bg-[#0B0F0D] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[#263329] pb-4">
                <div className="flex items-center gap-2.5">
                  <Monitor className="h-4 w-4 text-[#8BE04E]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-sm font-medium text-[#F3F5EF]">
                    {SERVER_CONFIG.game}
                  </span>
                </div>
                <span className="rounded-[2px] border border-[#263329] bg-[#121914] px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#D6F5A3]">
                  Confirmed
                </span>
              </div>

              <div className="mt-4">
                <span className="text-xs font-medium uppercase tracking-[0.1em] text-[#7F8C81]">
                  Server Address
                </span>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <code className="rounded-[4px] border border-[#263329] bg-[#121914] px-3.5 py-2.5 font-mono text-base font-medium text-[#F3F5EF]">
                    {SERVER_CONFIG.ip}
                  </code>
                  <CopyIpButton variant="accent" />
                </div>
              </div>

              <p className="mt-4 border-t border-[#263329] pt-4 text-xs leading-relaxed text-[#929D94]">
                {SERVER_CONFIG.bedrockNote}{" "}
                <a
                  href={SERVER_CONFIG.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#D6F5A3] underline underline-offset-4 hover:text-[#8BE04E]"
                >
                  <span>Ask on Discord</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </p>
            </div>
          </motion.div>

          {/* Right 4-Step Architectural Guide */}
          <div className="lg:col-span-7">
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {JOIN_STEPS.map((item, idx) => (
                <motion.li
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col justify-between rounded-[4px] border border-[#263329] bg-[#0B0F0D] p-6 transition-colors duration-150 hover:border-[#354739]"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#263329] pb-4">
                      <span className="font-display text-3xl font-bold text-[#8BE04E]">
                        {item.step}
                      </span>
                      {item.detail && (
                        <span className="font-mono text-xs text-[#7F8C81]">
                          {item.detail}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-5 text-2xl font-semibold uppercase tracking-[-0.01em] text-[#F3F5EF]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#929D94]">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
