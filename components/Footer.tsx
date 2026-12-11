import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { CopyIpButton } from "@/components/CopyIpButton";
import { GAME_MODES, SERVER_CONFIG } from "@/lib/server-config";

export function Footer() {
  return (
    <footer className="border-t border-[#263329] bg-[#0B0F0D] text-[#929D94]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & IP Block */}
          <div className="lg:col-span-5">
            <Link href="/#top" className="inline-flex items-center gap-3">
              <BrandMark className="h-12 w-12" size={56} />
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F3F5EF] uppercase">
                  MCOrbit
                </span>
                <span className="font-mono text-xs font-medium text-[#8BE04E]">
                  SMP
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#929D94]">
              {SERVER_CONFIG.conceptLine} A community-driven Minecraft multiplayer
              network spanning Survival, Lifesteal, OneBlock, and Parkour.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex min-h-[44px] items-center rounded-[4px] border border-[#263329] bg-[#121914] px-3.5 font-mono text-sm text-[#F3F5EF]">
                {SERVER_CONFIG.ip}
              </div>
              <CopyIpButton variant="accent" label="Copy IP" />
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F5EF]">
                Navigation
              </h2>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link
                    href="/#top"
                    className="inline-flex min-h-[40px] items-center text-sm text-[#929D94] transition-colors hover:text-[#F3F5EF]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#modes"
                    className="inline-flex min-h-[40px] items-center text-sm text-[#929D94] transition-colors hover:text-[#F3F5EF]"
                  >
                    Game Modes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#gallery"
                    className="inline-flex min-h-[40px] items-center text-sm text-[#929D94] transition-colors hover:text-[#F3F5EF]"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#join"
                    className="inline-flex min-h-[40px] items-center text-sm text-[#929D94] transition-colors hover:text-[#F3F5EF]"
                  >
                    How to Join
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="inline-flex min-h-[40px] items-center text-sm text-[#929D94] transition-colors hover:text-[#F3F5EF]"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F5EF]">
                Game Modes
              </h2>
              <ul className="mt-4 space-y-1">
                {GAME_MODES.map((mode) => (
                  <li key={mode.id}>
                    <Link
                      href={`/#mode-${mode.slug}`}
                      className="inline-flex min-h-[40px] items-center text-sm text-[#929D94] transition-colors hover:text-[#F3F5EF]"
                    >
                      {mode.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F3F5EF]">
                Community
              </h2>
              <ul className="mt-4 space-y-1">
                <li>
                  <a
                    href={SERVER_CONFIG.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-[#929D94] transition-colors hover:text-[#8BE04E]"
                  >
                    <span>Discord Server</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/rules"
                    className="inline-flex min-h-[40px] items-center text-sm text-[#929D94] transition-colors hover:text-[#F3F5EF]"
                  >
                    Server Rules
                  </Link>
                </li>
                <li>
                  <span className="inline-flex min-h-[40px] items-center font-mono text-xs text-[#7F8C81]">
                    {SERVER_CONFIG.domain}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Disclaimer */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#263329] pt-8 text-xs leading-relaxed text-[#7F8C81] md:flex-row md:items-center md:justify-between">
          <p>© 2026 {SERVER_CONFIG.name}. All rights reserved.</p>
          <p className="max-w-2xl md:text-right">{SERVER_CONFIG.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
