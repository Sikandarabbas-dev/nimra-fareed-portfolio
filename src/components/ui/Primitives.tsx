import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Editorial primitives.
 *
 * Deliberately no generic "card": grouping is done with rules, indents,
 * numerals and whitespace rather than repeated boxes.
 */

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={`eyebrow flex items-center gap-3 ${
        tone === "light" ? "text-soft-aqua" : "text-ocean-teal"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-8 ${tone === "light" ? "bg-soft-aqua/50" : "bg-ocean-teal/40"}`}
      />
      {children}
    </p>
  );
}

export function Section({
  children,
  className = "",
  tone = "ivory",
  id,
  rule = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: "ivory" | "white" | "deep" | "wash";
  id?: string;
  /** Hairline along the top edge, for quiet transitions between light tones */
  rule?: boolean;
}) {
  const bg = {
    deep: "bg-deep-teal text-ivory",
    white: "bg-paper",
    ivory: "bg-ivory",
    // A solid half-step between paper and ivory, so two light sections never
    // sit flat against each other — no gradient, no texture.
    wash: "bg-ivory-dim",
  }[tone];

  return (
    <section
      id={id}
      className={`relative ${bg} ${id ? "scroll-mt-20" : ""} ${className}`}
    >
      {rule && (
        <span
          aria-hidden="true"
          className="absolute inset-x-5 top-0 h-px bg-deep-teal/10 sm:inset-x-8"
        />
      )}
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  action,
  align = "split",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  action?: { href: string; label: string };
  align?: "split" | "stack";
}) {
  return (
    <div
      className={
        align === "split"
          ? "flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          : "max-w-3xl"
      }
    >
      <div>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2
          className={`font-display mt-4 max-w-2xl text-[length:var(--text-h2)] leading-[1.12] ${
            tone === "light" ? "text-ivory" : "text-deep-teal"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`prose-measure mt-4 text-[0.98rem] leading-relaxed ${
              tone === "light" ? "text-ivory/70" : "text-deep-teal/70"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && (
        <TextLink href={action.href} tone={tone}>
          {action.label}
        </TextLink>
      )}
    </div>
  );
}

export function TextLink({
  href,
  children,
  tone = "dark",
  external = false,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  external?: boolean;
}) {
  const cls = `group inline-flex shrink-0 items-center gap-2 text-sm font-medium ${
    tone === "light" ? "text-soft-aqua" : "text-ocean-teal"
  }`;

  const inner = (
    <>
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${
            tone === "light" ? "bg-soft-aqua" : "bg-ocean-teal"
          }`}
        />
      </span>
      <span
        aria-hidden="true"
        className="transition-transform duration-500 group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  external?: boolean;
}) {
  const styles = {
    primary: "bg-deep-teal text-ivory hover:bg-ocean-teal",
    light: "bg-soft-aqua text-deep-teal hover:bg-ivory",
    ghost: "border border-white/35 text-ivory hover:border-soft-aqua hover:text-soft-aqua",
  }[variant];

  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ${styles}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function StatBlock({
  value,
  label,
  tone = "dark",
}: {
  value: string;
  label: string;
  tone?: "dark" | "light";
}) {
  return (
    <div>
      <p
        className={`font-display text-4xl sm:text-5xl ${
          tone === "light" ? "text-soft-aqua" : "text-ocean-teal"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-2 text-xs leading-snug ${
          tone === "light" ? "text-ivory/60" : "text-deep-teal/60"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

/** Large editorial numeral used to index list entries. */
export function Numeral({
  n,
  tone = "dark",
  className = "",
}: {
  n: number;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`font-display tabular-nums ${
        tone === "light" ? "text-soft-aqua/40" : "text-ocean-teal/35"
      } ${className}`}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** Label / value pair for metadata rows. */
export function Field({
  label,
  children,
  tone = "dark",
}: {
  label: string;
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <div>
      <dt
        className={`eyebrow text-[0.6rem] ${
          tone === "light" ? "text-ivory/40" : "text-deep-teal/40"
        }`}
      >
        {label}
      </dt>
      <dd
        className={`mt-1.5 text-sm ${
          tone === "light" ? "text-ivory/80" : "text-deep-teal/80"
        }`}
      >
        {children}
      </dd>
    </div>
  );
}
