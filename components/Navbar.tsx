"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BrandMark } from "@/components/BrandMark";
import { NAV_LINKS, SERVER_CONFIG } from "@/lib/server-config";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ease-[var(--ease-out-expo)] ${
        scrolled || mobileOpen
          ? "bg-[#0B0F0D]/95 border-b border-[#263329] backdrop-blur-md"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/#top"
          className="group flex min-h-[44px] items-center gap-2.5 pr-2"
          aria-label="MCOrbit SMP Home"
        >
          <BrandMark
            className="h-10 w-10 transition-transform duration-150 ease-[var(--ease-out-expo)] group-hover:scale-105"
            size={48}
            priority
          />
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F3F5EF] uppercase">
              MCOrbit
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#8BE04E]">
              SMP
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isExternal = "external" in item && item.external;
            return isExternal ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex min-h-[44px] items-center gap-1 rounded-[4px] px-3.5 text-sm font-medium text-[#929D94] transition-colors duration-150 hover:text-[#F3F5EF]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#7F8C81] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8BE04E]" strokeWidth={1.75} aria-hidden="true" />
                <span className="pointer-events-none absolute inset-x-3.5 bottom-2 h-px origin-left scale-x-0 bg-[#8BE04E] transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="group relative inline-flex min-h-[44px] items-center rounded-[4px] px-3.5 text-sm font-medium text-[#929D94] transition-colors duration-150 hover:text-[#F3F5EF]"
              >
                <span>{item.label}</span>
                <span className="pointer-events-none absolute inset-x-3.5 bottom-2 h-px origin-left scale-x-0 bg-[#8BE04E] transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#join"
            className="hidden min-h-[44px] items-center justify-center rounded-[4px] bg-[#8BE04E] px-5 text-sm font-semibold text-[#0B0F0D] transition-[background-color,transform] duration-150 ease-[var(--ease-out-expo)] hover:bg-[#9CE865] active:scale-[0.98] sm:inline-flex"
          >
            Play Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#263329] bg-[#121914] text-[#F3F5EF] transition-colors duration-150 hover:border-[#354739] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[calc(100dvh-4rem)] flex-col justify-between border-b border-[#263329] bg-[#0B0F0D] px-5 pb-8 pt-4 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#263329]">
              {NAV_LINKS.map((item, idx) => {
                const isExternal = "external" in item && item.external;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#F3F5EF]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 text-[#8BE04E]" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#F3F5EF]"
                      >
                        <span>{item.label}</span>
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-[#263329] pt-5">
              <div className="flex items-center justify-between rounded-[4px] border border-[#263329] bg-[#121914] px-4 py-3">
                <span className="text-xs font-medium text-[#929D94]">Server IP</span>
                <span className="font-mono text-sm font-medium text-[#F3F5EF]">
                  {SERVER_CONFIG.ip}
                </span>
              </div>
              <Link
                href="/#join"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-center rounded-[4px] bg-[#8BE04E] px-5 text-sm font-semibold text-[#0B0F0D] transition-colors hover:bg-[#9CE865]"
              >
                Play Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
