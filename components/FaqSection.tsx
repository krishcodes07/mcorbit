"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FAQ_ITEMS, SERVER_CONFIG } from "@/lib/server-config";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="border-b border-[#263329] bg-[#121914] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8BE04E]">
                Frequently Asked
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#F3F5EF]">
                Questions Before You Orbit.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#929D94]">
                Clear answers about connecting, versions, game modes, and support. If a
                specific detail is still evolving, our Discord team is the fastest place
                to confirm.
              </p>

              <a
                href={SERVER_CONFIG.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#263329] bg-[#0B0F0D] px-4 text-sm font-medium text-[#F3F5EF] transition-colors hover:border-[#8BE04E]"
              >
                <span>Ask the community on Discord</span>
                <ArrowUpRight className="h-4 w-4 text-[#8BE04E]" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="divide-y divide-[#263329] border-y border-[#263329]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#D6F5A3] cursor-pointer"
                    >
                      <span className="text-base font-medium text-[#F3F5EF] sm:text-lg">
                        {item.question}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#263329] bg-[#0B0F0D] text-[#8BE04E]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${item.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-sm leading-relaxed text-[#929D94] sm:text-base">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
