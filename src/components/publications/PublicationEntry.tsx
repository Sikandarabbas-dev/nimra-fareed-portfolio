"use client";

import { ColumnReveal, RuleWipe } from "@/components/ui/motion";
import { Field, Numeral } from "@/components/ui/Primitives";
import {
  doiUrl,
  type PublishedWork,
  type UnderReviewWork,
} from "@/content/publications";

/**
 * Published work, as an editorial entry: a hairline rule, a numeral and
 * typographic hierarchy instead of a card. The title is the link, and it
 * stretches over the whole entry so the entire row stays clickable.
 */
export function PublicationEntry({
  work,
  index,
}: {
  work: PublishedWork;
  index: number;
}) {
  return (
    <div className="group relative">
      <RuleWipe delay={index * 0.08} />
      <ColumnReveal
        delay={index * 0.1}
        className="grid gap-6 py-10 sm:grid-cols-[auto_1fr] sm:gap-10 sm:py-12"
      >
        <Numeral n={index + 1} className="text-2xl sm:text-3xl" />

        <div>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ocean-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-soft-aqua" />
              {work.status}
            </span>
            <span className="text-xs text-deep-teal/45">{work.year}</span>
          </p>

          <h3 className="font-display mt-4 max-w-4xl text-xl leading-snug text-deep-teal transition-colors duration-500 group-hover:text-ocean-teal sm:text-[1.7rem]">
            <a
              href={doiUrl(work.doi)}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 after:content-['']"
            >
              {work.title}
            </a>
          </h3>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-deep-teal/60">
            {work.authors.map((author, i) => (
              <span key={author.name}>
                <span
                  className={author.self ? "font-semibold text-deep-teal" : ""}
                >
                  {author.name}
                </span>
                {i < work.authors.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>

          <dl className="mt-7 grid max-w-3xl gap-x-10 gap-y-5 sm:grid-cols-3">
            <Field label="Journal">
              <span className="italic">{work.journal}</span>
            </Field>
            <Field label="Publisher">{work.publisher}</Field>
            <Field label={work.articleNumber ? "Volume · Article" : "DOI"}>
              <span className="break-words">
                {work.articleNumber
                  ? `${work.volume}, ${work.articleNumber}`
                  : work.doi}
              </span>
            </Field>
          </dl>

          <p className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-ocean-teal">
            <span className="relative">
              View on publisher site
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ocean-teal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </span>
            <span
              aria-hidden="true"
              className="transition-transform duration-500 group-hover:translate-x-1"
            >
              ↗
            </span>
          </p>
        </div>
      </ColumnReveal>
    </div>
  );
}

/**
 * Manuscripts in review: same editorial rhythm, muted, and deliberately
 * carrying no link or DOI until the paper is actually published.
 */
export function UnderReviewEntry({
  work,
  index,
}: {
  work: UnderReviewWork;
  index: number;
}) {
  return (
    <div>
      <RuleWipe delay={index * 0.08} />
      <ColumnReveal
        delay={index * 0.1}
        className="grid gap-6 py-9 sm:grid-cols-[auto_1fr] sm:gap-10"
      >
        <Numeral n={index + 1} className="text-2xl sm:text-3xl" />
        <div>
          <p className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-deep-teal/50">
            <span className="h-1.5 w-1.5 rounded-full border border-deep-teal/40" />
            {work.status}
          </p>
          <h3 className="font-display mt-4 max-w-4xl text-lg leading-snug text-deep-teal/85 sm:text-xl">
            {work.title}
          </h3>
          <dl className="mt-6 grid max-w-2xl gap-x-10 gap-y-5 sm:grid-cols-2">
            <Field label="Submitted to">
              <span className="italic">{work.journal}</span>
            </Field>
            <Field label="Publisher">{work.publisher}</Field>
          </dl>
        </div>
      </ColumnReveal>
    </div>
  );
}
