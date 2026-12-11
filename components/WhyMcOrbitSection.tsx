"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { WHY_PILLARS } from "@/lib/server-config";

export function WhyMcOrbitSection() {
  return (
    <section
      id="why-mcorbit"
      className="border-b border-[#263329] bg-[#121914] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Thesis */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8BE04E]">
                Why MCOrbit
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#F3F5EF]">
                Built Around Players Who Stay.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#929D94]">
                Too many Minecraft networks trade atmosphere and community for bloated menus
                and short-lived gimmicks. MCOrbit keeps four focused game modes under one
                clean hub so friends can build, compete, and explore together.
              </p>

              <div className="mt-8 border-t border-[#263329] pt-6">
                <Link
                  href="/rules"
                  className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#D6F5A3] transition-colors hover:text-[#8BE04E]"
                >
                  <span>Read our community standards & rules</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Typographic Hairline Ledger */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#263329] border-y border-[#263329]">
              {WHY_PILLARS.map((pillar, idx) => (
                <motion.li
                  key={pillar.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative grid grid-cols-1 gap-3 py-6 transition-colors duration-150 hover:bg-[#18221B]/55 sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-4"
                >
                  <span className="font-mono text-xs font-medium text-[#8BE04E] sm:col-span-2 sm:pt-1">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.01em] text-[#F3F5EF] transition-colors group-hover:text-[#D6F5A3]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#929D94] sm:text-base">
                      {pillar.body}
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
