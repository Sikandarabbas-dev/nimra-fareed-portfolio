import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content/profile";

const columns = [
  {
    title: "Site",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/research", label: "Research" },
    ],
  },
  {
    title: "Work",
    links: [
      { href: "/publications", label: "Publications" },
      { href: "/experience", label: "Experience" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-deep-teal text-ivory">
      {/* Full-bleed atmospheric nanomaterial image */}
      <Image
        src="/images/footer-nanomaterial.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        quality={82}
        className="-z-20 object-cover object-center"
      />
      {/* Contrast overlay — keeps every line of text well clear of AA */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,44,53,0.90)_0%,rgba(16,44,53,0.62)_45%,rgba(16,44,53,0.90)_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between sm:gap-12">
          <div>
            <p className="font-display text-2xl text-white">{profile.name}</p>
            <p className="mt-1 eyebrow text-soft-aqua/80">
              {profile.shortTitle}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-4 inline-flex items-center text-sm text-ivory/85 transition-colors hover:text-soft-aqua"
            >
              <span className="relative">
                {profile.email}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-soft-aqua transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </span>
            </a>
          </div>

          {/* The two link columns read as one pair, close together, rather
              than being stretched apart across the full width. */}
          <div className="flex gap-12 sm:gap-16">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="min-w-28">
                <p className="eyebrow text-soft-aqua/70">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="group inline-flex text-sm text-ivory/70 transition-colors hover:text-white"
                      >
                        <span className="relative">
                          {l.label}
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white/70 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/12 pt-5 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>
            Powered by{" "}
            <a
              href="https://www.novaroxdigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex font-medium text-ivory/80 transition-colors hover:text-soft-aqua"
            >
              <span className="relative">
                NovaroX Digital Company
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-soft-aqua transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
