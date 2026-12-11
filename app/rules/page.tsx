import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldAlert } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SERVER_CONFIG, SERVER_RULES } from "@/lib/server-config";

export const metadata: Metadata = {
  title: "Server Rules",
  description:
    "Community standards and fair-play guidelines for MCOrbit SMP across Survival, Lifesteal, OneBlock, and Parkour.",
};

export default function RulesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#0B0F0D] pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#929D94] transition-colors hover:text-[#8BE04E]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to MCOrbit Home</span>
          </Link>

          <header className="mt-6 border-b border-[#263329] pb-10">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8BE04E]">
              Community Standards
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-[#F3F5EF]">
              MCOrbit Server Rules
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#929D94] sm:text-lg">
              Fair play keeps every mode—Survival, Lifesteal, OneBlock, and Parkour—worth
              returning to. These core rules apply across all MCOrbit worlds and our
              Discord community.
            </p>
          </header>

          <ol className="mt-10 divide-y divide-[#263329] border-b border-[#263329]">
            {SERVER_RULES.map((rule) => (
              <li
                key={rule.code}
                className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-start sm:gap-6"
              >
                <span className="font-mono text-xs font-medium text-[#8BE04E] sm:col-span-2 sm:pt-1">
                  {rule.code}
                </span>
                <div className="sm:col-span-10">
                  <h2 className="font-display text-2xl font-semibold uppercase text-[#F3F5EF]">
                    {rule.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#929D94] sm:text-base">
                    {rule.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col gap-6 rounded-[4px] border border-[#263329] bg-[#121914] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <ShieldAlert
                className="mt-1 h-5 w-5 shrink-0 text-[#8BE04E]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-2xl font-bold uppercase text-[#F3F5EF]">
                  Need to Report an Issue or Appeal?
                </h2>
                <p className="mt-1 max-w-xl text-sm text-[#929D94]">
                  For detailed mode-specific updates, player reports, or moderation
                  appeals, reach out to MCOrbit staff on our official Discord.
                </p>
              </div>
            </div>

            <a
              href={SERVER_CONFIG.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#8BE04E] px-5 text-sm font-semibold text-[#0B0F0D] transition-colors hover:bg-[#9CE865]"
            >
              <span>Open Discord</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
