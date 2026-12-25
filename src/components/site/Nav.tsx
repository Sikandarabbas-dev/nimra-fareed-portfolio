"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/publications", label: "Publications" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Every page opens on a deep-teal band, so the bar starts light-on-dark
  // and settles to dark-on-ivory once the visitor scrolls past it.
  const onDark = !scrolled;

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500",
        onDark
          ? "border-b border-transparent bg-transparent"
          : "border-b border-deep-teal/10 bg-ivory/85 backdrop-blur-xl",
      ].join(" ")}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8"
      >
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Nimra Fareed — home"
        >
          <Mark dark={onDark} />
          <span className="leading-tight">
            <span
              className={[
                "block font-display text-[1.05rem] transition-colors duration-500",
                onDark ? "text-white" : "text-deep-teal",
              ].join(" ")}
            >
              Nimra Fareed
            </span>
            <span
              className={[
                "eyebrow block text-[0.57rem] transition-colors duration-500",
                onDark ? "text-soft-aqua" : "text-ocean-teal/70",
              ].join(" ")}
            >
              Materials Science
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "group relative block py-1 text-[0.9rem] tracking-[0.01em] transition-colors duration-300",
                    onDark
                      ? active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : active
                        ? "text-deep-teal"
                        : "text-deep-teal/60 hover:text-deep-teal",
                  ].join(" ")}
                >
                  {link.label}
                  {/* Hover: hairline wipes in from the left. */}
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100",
                      onDark ? "bg-white" : "bg-deep-teal",
                    ].join(" ")}
                  />
                  {/* Active: quiet persistent underline. */}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute -bottom-0.5 left-0 h-px w-full",
                        onDark ? "bg-soft-aqua" : "bg-ocean-teal/70",
                      ].join(" ")}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className={[
              "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-500",
              onDark
                ? "border-soft-aqua/60 text-soft-aqua hover:bg-soft-aqua hover:text-deep-teal"
                : "border-deep-teal bg-deep-teal text-ivory hover:bg-ocean-teal hover:border-ocean-teal",
            ].join(" ")}
          >
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={[
            "relative z-50 flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
            open
              ? "border-white/25 text-white"
              : onDark
                ? "border-white/25 text-white"
                : "border-deep-teal/15 text-deep-teal",
          ].join(" ")}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="relative block h-3.5 w-[18px]">
            <motion.span
              className="absolute left-0 block h-[1.5px] w-full rounded-full bg-current"
              animate={open ? { top: 6, rotate: 45 } : { top: 1, rotate: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              className="absolute left-0 top-[6px] block h-[1.5px] w-full rounded-full bg-current"
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              className="absolute left-0 block h-[1.5px] w-full rounded-full bg-current"
              animate={open ? { top: 6, rotate: -45 } : { top: 11, rotate: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 -z-10 h-dvh bg-deep-teal px-5 pb-10 pt-28 lg:hidden"
          >
            <ul className="relative">
              {links.map((link, i) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 + i * 0.05,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline justify-between border-b border-white/10 py-4 font-display text-3xl text-white"
                    >
                      <span className="relative">
                        {link.label}
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-1 left-0 h-px w-full bg-soft-aqua"
                          />
                        )}
                      </span>
                      <span className="eyebrow text-soft-aqua/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Mark({ dark }: { dark: boolean }) {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 40 40"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="20"
        cy="20"
        r="18.5"
        fill="none"
        stroke={dark ? "rgba(98,182,176,0.4)" : "rgba(23,91,100,0.22)"}
        strokeWidth="1"
      />
      {[0, 60, 120].map((deg) => (
        <ellipse
          key={deg}
          cx="20"
          cy="20"
          rx="17"
          ry="6.5"
          fill="none"
          stroke={dark ? "#62b6b0" : "#175b64"}
          strokeWidth="1.1"
          opacity="0.8"
          transform={`rotate(${deg} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="3.4" fill={dark ? "#62b6b0" : "#175b64"} />
    </svg>
  );
}
