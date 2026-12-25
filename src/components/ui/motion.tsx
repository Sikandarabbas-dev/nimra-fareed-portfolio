"use client";

import { motion, useReducedMotion, type Transition, type Variants } from "framer-motion";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

/**
 * Section-specific motion.
 *
 * Each section of the site gets its own entrance character rather than one
 * repeated fade.
 *
 * Reduced motion: the markup is identical either way — only the transition
 * changes. Every transform channel (y, x, scale, clipPath, filter) is given a
 * zero duration, so the element snaps to its resting position while still
 * invisible and only the opacity is animated. Keeping the rendered markup
 * constant also avoids an SSR/client hydration mismatch, since the preference
 * is only knowable on the client.
 *
 * Reveals are driven by `useReveal` rather than framer's `whileInView`: one
 * IntersectionObserver per element plus a hard safety timer, so content can
 * never be left permanently hidden — or, where a reveal clips its children,
 * left unclickable — if an observer callback is missed.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Zero-duration overrides for every non-opacity channel used on this site. */
const STILL = {
  y: { duration: 0 },
  x: { duration: 0 },
  scale: { duration: 0 },
  scaleX: { duration: 0 },
  clipPath: { duration: 0 },
  filter: { duration: 0 },
} as const;

function useTransition() {
  const reduce = useReducedMotion();
  return (duration: number, delay = 0): Transition =>
    reduce
      ? { duration: 0.25, delay, ease: "linear", ...STILL }
      : { duration, delay, ease: EASE };
}

/** Cache motion components so `as` does not create a new type every render. */
const motionCache = new Map<ElementType, ElementType>();
function useMotionTag(as: ElementType): ElementType {
  return useMemo(() => {
    const cached = motionCache.get(as);
    if (cached) return cached;
    const created = motion.create(as as never) as ElementType;
    motionCache.set(as, created);
    return created;
  }, [as]);
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (shown) return;
    const node = ref.current;
    if (!node) return;

    // Safety net: whatever happens with the observer, reveal shortly after.
    const timer = window.setTimeout(() => setShown(true), 2000);

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setShown(true);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [shown]);

  return { ref, shown };
}

/* ------------------------------------------------------------------ */
/* 1. Editorial rise — page intros and general prose                    */
/* ------------------------------------------------------------------ */

export function Rise({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const Tag = useMotionTag(as);
  const transition = useTransition();
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 26 }}
      animate={shown ? { opacity: 1, y: 0 } : undefined}
      transition={transition(0.8, delay)}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Stagger — research interests                                      */
/* ------------------------------------------------------------------ */

export function Stagger({
  children,
  className,
  as = "ul",
  gap = 0.09,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  gap?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = useMotionTag(as);
  const { ref, shown } = useReveal<HTMLUListElement>();
  return (
    <Tag
      ref={ref}
      className={className}
      initial="hidden"
      animate={shown ? "shown" : "hidden"}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: reduce ? 0 : gap } },
      }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "li",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const Tag = useMotionTag(as);
  const transition = useTransition();
  const variants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(5px)" },
    shown: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: transition(0.75),
    },
  };
  return (
    <Tag className={className} variants={variants}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Column reveal — publications; the rule wipes, the text slides in  */
/* ------------------------------------------------------------------ */

export function ColumnReveal({
  children,
  delay = 0,
  className,
  as = "article",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const Tag = useMotionTag(as);
  const transition = useTransition();
  const { ref, shown } = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={className}
      initial={{ opacity: 0, x: -26 }}
      animate={shown ? { opacity: 1, x: 0 } : undefined}
      transition={transition(0.85, delay)}
    >
      {children}
    </Tag>
  );
}

export function RuleWipe({
  delay = 0,
  className = "",
  tone = "dark",
}: {
  delay?: number;
  className?: string;
  tone?: "dark" | "light";
}) {
  const transition = useTransition();
  const { ref, shown } = useReveal<HTMLSpanElement>();
  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      className={`block h-px origin-left ${
        tone === "light" ? "bg-ivory/20" : "bg-deep-teal/14"
      } ${className}`}
      initial={{ scaleX: 0 }}
      animate={shown ? { scaleX: 1 } : undefined}
      transition={transition(1.1, delay)}
    />
  );
}

/* ------------------------------------------------------------------ */
/* 4. Image reveal — certificates; the frame unveils the artwork        */
/* ------------------------------------------------------------------ */

export function ImageReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const transition = useTransition();
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)", scale: 1.02 }}
      animate={
        shown
          ? { opacity: 1, clipPath: "inset(0 0 0% 0)", scale: 1 }
          : undefined
      }
      transition={transition(1.05, delay)}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Timeline — experience; marker scales, content slides up           */
/* ------------------------------------------------------------------ */

export function TimelineEntry({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { ref, shown } = useReveal<HTMLLIElement>();
  return (
    <motion.li
      ref={ref}
      className={className}
      initial="hidden"
      animate={shown ? "shown" : "hidden"}
      variants={{
        hidden: {},
        shown: {
          transition: {
            delayChildren: reduce ? 0 : delay,
            staggerChildren: reduce ? 0 : 0.12,
          },
        },
      }}
    >
      {children}
    </motion.li>
  );
}

export function TimelineMarker({ className = "" }: { className?: string }) {
  const transition = useTransition();
  return (
    <motion.span
      aria-hidden="true"
      className={className}
      variants={{
        hidden: { scale: 0, opacity: 0 },
        shown: { scale: 1, opacity: 1, transition: transition(0.5) },
      }}
    />
  );
}

export function TimelineBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const transition = useTransition();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 22 },
        shown: { opacity: 1, y: 0, transition: transition(0.7) },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Soft fade — contact; quiet, no translation                        */
/* ------------------------------------------------------------------ */

export function SoftFade({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const Tag = useMotionTag(as);
  const transition = useTransition();
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.985 }}
      animate={shown ? { opacity: 1, scale: 1 } : undefined}
      transition={transition(1.1, delay)}
    >
      {children}
    </Tag>
  );
}
