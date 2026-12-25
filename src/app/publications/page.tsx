import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Primitives";
import { Rise, RuleWipe } from "@/components/ui/motion";
import {
  PublicationEntry,
  UnderReviewEntry,
} from "@/components/publications/PublicationEntry";
import {
  doiUrl,
  formatAuthors,
  publishedWorks,
  underReviewWorks,
} from "@/content/publications";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Peer-reviewed publications and manuscripts under review by Nimra Fareed, covering doped metal-oxide nanoparticles and heterojunction nanocomposites.",
};

export default function PublicationsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Publications — ${profile.name}`,
    itemListElement: publishedWorks.map((work, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "ScholarlyArticle",
        name: work.title,
        author: work.authors.map((a) => ({ "@type": "Person", name: a.name })),
        datePublished: work.year,
        isPartOf: { "@type": "Periodical", name: work.journal },
        publisher: { "@type": "Organization", name: work.publisher },
        sameAs: doiUrl(work.doi),
        identifier: work.doi,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        eyebrow="Publications"
        title="Published research and manuscripts under review."
        description="Published papers link directly to the publisher's record via DOI. Manuscripts still in peer review are listed separately and carry no link until they appear in print."
      />

      <Section tone="ivory">
        <SectionHeading
          eyebrow={`Published · ${publishedWorks.length}`}
          title="Peer-reviewed publications"
          description="Select any publication to open the publisher's record in a new tab."
          align="stack"
        />
        <div className="mt-14">
          {publishedWorks.map((work, index) => (
            <PublicationEntry key={work.id} work={work} index={index} />
          ))}
          <RuleWipe delay={0.2} />
        </div>

        <Rise delay={0.06}>
          <details className="group mt-12 max-w-4xl">
            <summary className="cursor-pointer list-none text-sm font-medium text-ocean-teal">
              <span className="inline-flex items-center gap-2">
                <span className="transition-transform duration-300 group-open:rotate-90">
                  ›
                </span>
                Plain-text citations
              </span>
            </summary>
            <ol className="mt-6 space-y-5 border-l border-deep-teal/12 pl-6 text-sm leading-relaxed text-deep-teal/70">
              {publishedWorks.map((work) => (
                <li key={work.id}>
                  {formatAuthors(work.authors)} ({work.year}). {work.title}.{" "}
                  <em>{work.journal}</em>
                  {work.volume ? `, ${work.volume}` : ""}
                  {work.articleNumber ? `, ${work.articleNumber}` : ""}.{" "}
                  {doiUrl(work.doi)}
                </li>
              ))}
            </ol>
          </details>
        </Rise>
      </Section>

      <Section tone="wash" rule>
        <SectionHeading
          eyebrow={`Under review · ${underReviewWorks.length}`}
          title="Manuscripts in peer review"
          description="These manuscripts have been submitted and are currently under review. They are not yet published and have no DOI."
          align="stack"
        />
        <div className="mt-14">
          {underReviewWorks.map((work, index) => (
            <UnderReviewEntry key={work.id} work={work} index={index} />
          ))}
          <RuleWipe delay={0.2} />
        </div>
      </Section>
    </>
  );
}
