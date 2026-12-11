"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { GALLERY_ITEMS } from "@/lib/server-config";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const next = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="border-b border-[#263329] bg-[#0B0F0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8BE04E]">
              Server Gallery
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.015em] text-[#F3F5EF]">
              Inside the Orbit.
            </h2>
          </div>

          <p className="max-w-md border-l border-[#263329] pl-4 text-xs leading-relaxed text-[#929D94] sm:text-sm">
            Visual preview frames: conceptual voxel world renders representing each
            MCOrbit environment while live in-game server captures are collected.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.42,
                delay: (idx % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-[4px] border border-[#263329] bg-[#121914] text-left transition-colors duration-150 hover:border-[#354739] cursor-pointer ${item.spanClass}`}
              aria-label={`Open ${item.title} in full-screen gallery`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw"
                className="object-cover transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F0D]/90 via-[#0B0F0D]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8BE04E]">
                    {item.category}
                  </span>
                  <p className="font-display mt-0.5 text-xl font-semibold uppercase text-[#F3F5EF] sm:text-2xl">
                    {item.title}
                  </p>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#263329] bg-[#0B0F0D]/80 text-[#F3F5EF] transition-colors group-hover:border-[#8BE04E] group-hover:text-[#8BE04E]">
                  <Expand className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox — Viewport Height Safe */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex h-[100dvh] flex-col justify-between bg-[#0B0F0D]/95 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} gallery preview`}
            onClick={close}
          >
            <div
              className="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#8BE04E]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(GALLERY_ITEMS.length).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-[#929D94]">
                  {activeItem.category}
                </span>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#263329] bg-[#121914] text-[#F3F5EF] transition-colors hover:border-[#8BE04E] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative mx-auto my-3 flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-[4px] border border-[#263329] bg-[#121914]"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeItem.image}
                    alt={activeItem.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              className="mx-auto flex w-full max-w-6xl shrink-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#F3F5EF]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-[#929D94]">
                  {activeItem.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={prev}
                  aria-label="Previous image"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#263329] bg-[#121914] text-[#F3F5EF] transition-colors hover:border-[#8BE04E] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={next}
                  aria-label="Next image"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#263329] bg-[#121914] text-[#F3F5EF] transition-colors hover:border-[#8BE04E] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
