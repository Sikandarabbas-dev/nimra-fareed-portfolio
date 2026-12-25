import Link from "next/link";
import { HeroScene } from "@/components/three";
import {
  Button,
  Eyebrow,
  Numeral,
  Section,
  SectionHeading,
  StatBlock,
  TextLink,
} from "@/components/ui/Primitives";
import {
  ColumnReveal,
  Rise,
  RuleWipe,
  SoftFade,
  Stagger,
  StaggerItem,
  TimelineBody,
  TimelineEntry,
  TimelineMarker,
} from "@/components/ui/motion";
import { CertificateGallery } from "@/components/certificates/CertificateGallery";
import { PublicationEntry } from "@/components/publications/PublicationEntry";
import { profile } from "@/content/profile";
import { education } from "@/content/education";
import { researchInterests, thesis } from "@/content/research";
import { publishedWorks, underReviewWorks } from "@/content/publications";
import { experience, researchEngagements } from "@/content/experience";
import { certificates } from "@/content/certificates";

export default function HomePage() {
  const activity = [...experience, ...researchEngagements].slice(0, 3);

  return (
    <>
      {/* ------------------------------------------------- Hero */}
      <section className="relative isolate flex min-h-[94svh] items-center overflow-hidden bg-deep-teal text-ivory">
        <div className="absolute inset-0">
          <HeroScene />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(16,44,53,0.97)_0%,rgba(16,44,53,0.88)_36%,rgba(16,44,53,0.5)_58%,rgba(16,44,53,0.12)_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ivory"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8 sm:pb-32 sm:pt-40">
          <Rise>
            <Eyebrow tone="light">{profile.title}</Eyebrow>
          </Rise>

          <Rise delay={0.08}>
            <h1 className="font-display mt-6 max-w-4xl text-[length:var(--text-display)] leading-[0.98] text-white">
              {profile.name}
            </h1>
          </Rise>

          <Rise delay={0.16}>
            <p className="prose-measure mt-7 text-base leading-relaxed text-ivory/75 sm:text-lg">
              {profile.tagline}
            </p>
          </Rise>

          <Rise delay={0.24}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/research" variant="light">
                Explore the research
              </Button>
              <Button href="/publications" variant="ghost">
                View publications
              </Button>
            </div>
          </Rise>

          <div className="mt-16 max-w-3xl">
            <RuleWipe tone="light" delay={0.3} />
            <Stagger
              as="dl"
              className="grid grid-cols-2 gap-8 pt-8 sm:grid-cols-4"
              gap={0.08}
            >
              {[
                ["3.87", "MPhil CGPA out of 4.00"],
                ["2nd", "Position in order of merit"],
                [String(publishedWorks.length), "Peer-reviewed publications"],
                [String(underReviewWorks.length), "Manuscripts under review"],
              ].map(([value, label]) => (
                <StaggerItem as="div" key={label}>
                  <StatBlock tone="light" value={value} label={label} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Introduction */}
      <Section tone="ivory">
        <div className="grid gap-14 lg:grid-cols-[1.18fr_1fr] lg:gap-24">
          <Rise>
            <Eyebrow>Introduction</Eyebrow>
            <p className="font-display mt-6 text-[length:var(--text-h2)] leading-[1.18] text-deep-teal">
              Designing and characterising metal-oxide nanomaterials for energy
              storage and environmental applications.
            </p>
            <p className="prose-measure mt-7 text-[0.98rem] leading-relaxed text-deep-teal/70">
              {profile.intro}
            </p>
            <div className="mt-8">
              <TextLink href="/about">Read the full background</TextLink>
            </div>
          </Rise>

          {/* Current focus — an indented editorial column, not a panel */}
          <Rise delay={0.12} className="lg:pt-3">
            <div className="border-l border-ocean-teal/25 pl-7 sm:pl-9">
              <Eyebrow>Current focus</Eyebrow>
              <p className="font-display mt-5 text-xl leading-snug text-deep-teal">
                {thesis.title}
              </p>
              <p className="mt-3 text-sm text-deep-teal/55">
                MPhil thesis · {thesis.institution} · {thesis.period}
              </p>
              <ul className="mt-8 space-y-0">
                {[
                  "Hydrothermal synthesis",
                  "Structural & optical analysis",
                  "Electrochemical evaluation",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-t border-deep-teal/10 py-3.5 text-sm text-deep-teal/75 last:border-b"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-soft-aqua" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <TextLink href="/research">Research in detail</TextLink>
              </div>
            </div>
          </Rise>
        </div>
      </Section>

      {/* ------------------------------------------------- Research interests */}
      <Section tone="wash" rule>
        <SectionHeading
          eyebrow="Research interests"
          title="Where the work sits"
          description="Five threads run through the thesis work and the collaborative studies — from how a material is made to how it behaves in a cell or under sunlight."
          action={{ href: "/research", label: "Research page" }}
        />
        <Stagger className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {researchInterests.map((interest, index) => (
            <StaggerItem key={interest.title}>
              <div className="border-t border-deep-teal/12 pt-5">
                <Numeral n={index + 1} className="text-sm" />
                <h3 className="font-display mt-3 text-lg text-deep-teal">
                  {interest.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-deep-teal/65">
                  {interest.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ------------------------------------------------- Academic overview */}
      <Section tone="deep" className="overflow-hidden">
        <div className="relative">
          <SectionHeading
            tone="light"
            eyebrow="Academic background"
            title="Qualifications and achievements"
            description="Degrees in Physics from the University of Sahiwal and Bahauddin Zakariya University, with a merit award for second position in the MPhil cohort."
            action={{ href: "/about", label: "About page" }}
          />

          <ol className="mt-16">
            {education.map((item, index) => (
              <TimelineEntry key={item.degree} delay={index * 0.05}>
                <TimelineBody className="grid gap-5 border-t border-white/12 py-8 sm:grid-cols-[1fr_auto] sm:items-start">
                  <div>
                    <p className="font-display text-xl text-white sm:text-2xl">
                      {item.degree}
                    </p>
                    <p className="mt-2 text-sm text-ivory/55">
                      {item.institution} · {item.period}
                    </p>
                    {item.thesis && (
                      <p className="mt-4 max-w-2xl text-sm italic leading-relaxed text-soft-aqua/85">
                        “{item.thesis}”
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <p className="font-display text-2xl text-soft-aqua">
                      {item.grade}
                    </p>
                    <p className="eyebrow mt-1 text-[0.58rem] text-ivory/40">
                      {item.gradeLabel}
                    </p>
                  </div>
                </TimelineBody>
              </TimelineEntry>
            ))}
          </ol>
        </div>
      </Section>

      {/* ------------------------------------------------- Publications preview */}
      <Section tone="ivory">
        <SectionHeading
          eyebrow="Selected publications"
          title="Peer-reviewed work"
          description="Two published studies in co-doped metal-oxide and heterojunction nanomaterials, with three further manuscripts currently under review."
          action={{ href: "/publications", label: "All publications" }}
        />
        <div className="mt-16">
          {publishedWorks.map((work, index) => (
            <PublicationEntry key={work.id} work={work} index={index} />
          ))}
        </div>
        <Rise delay={0.08}>
          <p className="mt-10 text-sm text-deep-teal/55">
            {underReviewWorks.length} further manuscripts are under peer review.{" "}
            <Link
              href="/publications"
              className="font-medium text-ocean-teal underline-offset-4 hover:underline"
            >
              See the full list
            </Link>
            .
          </p>
        </Rise>
      </Section>

      {/* ------------------------------------------------- Experience preview */}
      <Section tone="white" rule>
        <SectionHeading
          eyebrow="Experience"
          title="Teaching and research activity"
          action={{ href: "/experience", label: "Experience page" }}
        />
        <ol className="mt-16 border-l border-deep-teal/12 pl-8 sm:pl-12">
          {activity.map((entry, index) => {
            const current =
              "current" in entry && (entry as { current: boolean }).current;
            return (
              <TimelineEntry
                key={entry.role}
                delay={index * 0.04}
                className="relative pb-12 last:pb-0"
              >
                <TimelineMarker className="absolute -left-8 top-2 h-2 w-2 rounded-full bg-ocean-teal ring-4 ring-ivory sm:-left-12 sm:ml-2" />
                <TimelineBody>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="font-display text-lg leading-snug text-deep-teal">
                      {entry.role}
                    </h3>
                    {current && (
                      <span className="eyebrow text-[0.58rem] text-ocean-teal">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-deep-teal/60">
                    {entry.organisation}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-deep-teal/40">
                    {entry.period}
                  </p>
                  {"summary" in entry && entry.summary && (
                    <p className="prose-measure mt-4 text-sm leading-relaxed text-deep-teal/65">
                      {entry.summary}
                    </p>
                  )}
                </TimelineBody>
              </TimelineEntry>
            );
          })}
        </ol>
      </Section>

      {/* ------------------------------------------------- Certificates preview */}
      <Section tone="ivory">
        <SectionHeading
          eyebrow="Certificates"
          title="Awards and training"
          description="Original certificates, shown exactly as issued. Select any certificate to enlarge it."
          action={{ href: "/about#certificates", label: "Full presentation" }}
        />
        <div className="mt-16">
          <CertificateGallery items={certificates} columns={3} />
        </div>
      </Section>

      {/* ------------------------------------------------- Contact CTA */}
      <section className="relative isolate overflow-hidden bg-deep-teal text-ivory">
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <SoftFade>
            <Eyebrow tone="light" className="justify-center">
              Contact
            </Eyebrow>
            <h2 className="font-display mt-6 text-[length:var(--text-h1)] leading-[1.08] text-white">
              Open to research collaboration and academic discussion.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/70">
              For enquiries about the research, publications or potential
              collaboration, please get in touch.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button href="/contact" variant="light">
                Contact details
              </Button>
              <Button href={`mailto:${profile.email}`} variant="ghost">
                {profile.email}
              </Button>
            </div>
          </SoftFade>
        </div>
      </section>
    </>
  );
}
