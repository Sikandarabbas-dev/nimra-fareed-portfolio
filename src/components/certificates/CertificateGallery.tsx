"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ImageReveal } from "@/components/ui/motion";
import type { Certificate } from "@/content/certificates";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CertificateGallery({
  items,
  columns = 2,
}: {
  items: Certificate[];
  columns?: 2 | 3;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const active = activeIndex === null ? null : items[activeIndex];

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setActiveIndex((i) =>
        i === null ? i : (i + delta + items.length) % items.length,
      ),
    [items.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, step]);

  return (
    <>
      <ul
        className={`grid gap-x-10 gap-y-14 ${
          columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
        }`}
      >
        {items.map((certificate, index) => (
          <li key={certificate.id}>
            <article className="flex h-full flex-col">
              <div className="flex-1 border-t border-deep-teal/12 pt-5">
                <h3 className="font-display text-xl leading-snug text-deep-teal">
                  {certificate.heading}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-deep-teal/60">
                  {certificate.description}
                </p>
              </div>

              <ImageReveal delay={index * 0.1} className="mt-6">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Enlarge certificate: ${certificate.heading}`}
                  className="group block w-full text-left"
                >
                  {/* Fixed-ratio frame, object-contain: equal heights across
                      the row and no certificate artwork is ever cropped. */}
                  <span
                    className={`relative block overflow-hidden bg-white shadow-[0_1px_2px_rgba(16,44,53,0.05),0_18px_40px_-26px_rgba(16,44,53,0.45)] transition-shadow duration-700 group-hover:shadow-[0_2px_4px_rgba(16,44,53,0.06),0_34px_60px_-28px_rgba(16,44,53,0.55)] ${
                      columns === 3 ? "sm:aspect-[4/3]" : "sm:aspect-[5/4]"
                    }`}
                  >
                    <Image
                      src={certificate.image}
                      alt={`${certificate.heading}, issued by ${certificate.issuer}`}
                      width={certificate.width}
                      height={certificate.height}
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 520px"
                      className="h-auto w-full object-contain transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] sm:absolute sm:inset-0 sm:h-full"
                    />
                  </span>

                  <span className="mt-4 flex items-baseline justify-between gap-4 text-xs text-deep-teal/50">
                    <span>
                      {certificate.issuer} · {certificate.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-ocean-teal">
                      <span className="relative">
                        Enlarge
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ocean-teal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                        />
                      </span>
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 12 12"
                        aria-hidden="true"
                      >
                        <path
                          d="M4.5 1.5H1.5V4.5M7.5 1.5h3v3M10.5 7.5v3h-3M4.5 10.5h-3v-3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </span>
                </button>
              </ImageReveal>

              {certificate.verifyUrl && (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex self-start text-xs font-medium text-ocean-teal underline-offset-4 hover:underline"
                >
                  Verify certificate ↗
                </a>
              )}
            </article>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.heading}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-[90] flex flex-col bg-deep-teal/95 p-4 backdrop-blur-lg sm:p-8"
            onClick={close}
          >
            <div className="relative flex items-start justify-between gap-6 text-ivory">
              <div>
                <p className="eyebrow text-soft-aqua/80">{active.issuer}</p>
                <p className="font-display mt-1 text-lg sm:text-xl">
                  {active.heading}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="shrink-0 rounded-full border border-white/25 px-4 py-2 text-sm text-ivory transition-colors hover:border-soft-aqua hover:text-soft-aqua"
              >
                Close
              </button>
            </div>

            <motion.div
              key={active.id}
              initial={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, filter: "blur(8px)" }
              }
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: reduce ? 0.2 : 0.55, ease: EASE }}
              className="relative mt-5 flex min-h-0 flex-1 items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={active.image}
                alt={`${active.heading}, issued by ${active.issuer}`}
                width={active.width}
                height={active.height}
                sizes="92vw"
                className="max-h-full w-auto max-w-full bg-white object-contain shadow-[0_40px_90px_-30px_rgba(0,0,0,0.75)]"
                priority
              />
            </motion.div>

            {items.length > 1 && (
              <div
                className="relative mt-5 flex items-center justify-center gap-4"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="text-sm text-ivory/70 transition-colors hover:text-soft-aqua"
                >
                  ← Previous
                </button>
                <span className="text-xs tabular-nums text-ivory/40">
                  {(activeIndex ?? 0) + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="text-sm text-ivory/70 transition-colors hover:text-soft-aqua"
                >
                  Next →
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
