"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SERVER_CONFIG } from "@/lib/server-config";

interface CopyIpButtonProps {
  ip?: string;
  variant?: "accent" | "subtle" | "ghost";
  className?: string;
  label?: string;
}

export function CopyIpButton({
  ip = SERVER_CONFIG.ip,
  variant = "subtle",
  className = "",
  label,
}: CopyIpButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(ip);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = ip;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  const baseStyles =
    "inline-flex min-h-[44px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-[4px] px-4 text-sm font-medium transition-[background-color,border-color,color] duration-150 ease-[var(--ease-out-expo)] cursor-pointer select-none";

  const variantStyles = {
    accent:
      "bg-[#8BE04E] text-[#0B0F0D] font-semibold hover:bg-[#9CE865]",
    subtle:
      "bg-[#18221B] text-[#F3F5EF] border border-[#263329] hover:border-[#354739] hover:bg-[#1E2A22]",
    ghost:
      "bg-transparent text-[#D6F5A3] border border-[#263329] hover:border-[#8BE04E]/60 hover:bg-[#121914]",
  }[variant];

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.1 }}
      aria-label={copied ? `Copied ${ip} to clipboard` : `Copy server IP ${ip}`}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2"
          >
            <Check className="h-4 w-4 shrink-0 text-current" strokeWidth={2.2} aria-hidden="true" />
            <span>Copied IP</span>
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2"
          >
            <Copy className="h-4 w-4 shrink-0 text-current" strokeWidth={1.75} aria-hidden="true" />
            <span>{label ?? "Copy IP"}</span>
          </motion.span>
        )}
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? `${ip} copied to clipboard.` : ""}
      </span>
    </motion.button>
  );
}
