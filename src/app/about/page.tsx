import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import {
  Numeral,
  Section,
  SectionHeading,
  StatBlock,
} from "@/components/ui/Primitives";
import {
  Rise,
  RuleWipe,
  Stagger,
  StaggerItem,
  TimelineBody,
  TimelineEntry,
} from "@/components/ui/motion";
import { CertificateGallery } from "@/components/certificates/CertificateGallery";
import { profile } from "@/content/profile";
import { achievements, education } from "@/content/education";
import { certificates } from "@/content/certificates";
import { softwareSkills } from "@/content/research";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic background, qualifications, achievements and certificates of Nimra Fareed, MPhil Physics, University of Sahiwal.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A physicist working on advanced materials for energy and the environment."
        description="Academic background, qualifications and the awards and training that sit behind the research."
      />

      {/* ----------------------------------------- Biography */}
      <Section tone="ivory">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
          <Rise>
            <SectionHeading
              eyebrow="Biography"
              title="Professional background"
              align="stack"
            />
            <div className="prose-measure mt-9 space-y-6 text-[0.98rem] leading-relaxed text-deep-teal/75">
              {profile.biography.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Rise>

          <Rise delay={0.1} className="lg:pt-4">
            <div className="border-l border-ocean-teal/25 pl-7 sm:pl-9">
              <p className="eyebrow text-ocean-teal">At a glance</p>
              <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-9">
                <StatBlock value="3.87" label="MPhil CGPA / 4.00" />
                <StatBlock value="2nd" label="Order of merit" />
                <StatBlock value="2" label="Published papers" />
                <StatBlock value="3" label="Under review" />
              </dl>

              <p className="eyebrow mt-14 text-ocean-teal">Languages</p>
              <ul className="mt-6">
                {profile.languages.map((language) => (
                  <li
                    key={language.label}
                    className="flex items-baseline justify-between gap-4 border-t border-deep-teal/10 py-3.5 last:border-b"
                  >
                    <span className="text-sm font-medium text-deep-teal">
                      {language.label}
                    </span>
                    <span className="text-xs text-deep-teal/50">
                      {language.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Rise>
        </div>
      </Section>

      {/* ----------------------------------------- Education */}
      <Section tone="wash" rule>
        <SectionHeading
          eyebrow="Education"
          title="Academic qualifications"
          description="Degrees completed in Physics, with grades as recorded by the awarding institutions."
          align="stack"
        />
        <ol className="mt-16">
          {education.map((item, index) => (
            <TimelineEntry key={item.degree} delay={index * 0.05}>
              <RuleWipe delay={index * 0.07} />
              <TimelineBody className="grid gap-6 py-10 sm:grid-cols-[auto_1fr_auto] sm:gap-10">
                <Numeral n={index + 1} className="text-2xl sm:text-3xl" />
                <div>
                  <h3 className="font-display text-xl text-deep-teal sm:text-2xl">
                    {item.degree}
                  </h3>
                  <p className="mt-2 text-sm text-deep-teal/60">
                    {item.institution} · {item.location}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-deep-teal/40">
                    {item.period}
                  </p>
                  {item.thesis && (
                    <p className="mt-6 max-w-2xl border-l border-soft-aqua/70 pl-5 text-sm italic leading-relaxed text-deep-teal/75">
                      Thesis — {item.thesis}
                    </p>
                  )}
                  {item.note && (
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-deep-teal/60">
                      {item.note}
                    </p>
                  )}
                </div>
                <div className="sm:text-right">
                  <p className="font-display text-2xl text-ocean-teal">
                    {item.grade}
                  </p>
                  <p className="eyebrow mt-1 text-[0.58rem] text-deep-teal/40">
                    {item.gradeLabel}
                  </p>
                </div>
              </TimelineBody>
            </TimelineEntry>
          ))}
          <RuleWipe delay={0.2} />
        </ol>
      </Section>

      {/* ----------------------------------------- Achievements */}
      <Section tone="deep" className="overflow-hidden">
        <div className="relative">
          <SectionHeading
            tone="light"
            eyebrow="Academic achievements"
            title="Recognition and output"
            align="stack"
          />
          <Stagger className="mt-16 grid gap-x-12 gap-y-10 lg:grid-cols-3">
            {achievements.map((achievement, index) => (
              <StaggerItem key={achievement.title}>
                <div className="border-t border-white/15 pt-6">
                  <div className="flex items-baseline gap-4">
                    <Numeral n={index + 1} tone="light" className="text-sm" />
                    <span className="eyebrow text-[0.58rem] text-ivory/40">
                      {achievement.year}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-lg leading-snug text-white">
                    {achievement.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65">
                    {achievement.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* ----------------------------------------- Software */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Technical toolkit"
          title="Analysis software"
          description="Tools used routinely for processing and interpreting experimental data."
          align="stack"
        />
        <Stagger className="mt-16 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {softwareSkills.map((tool) => (
            <StaggerItem key={tool.name}>
              <div className="border-t border-deep-teal/12 pt-5">
                <h3 className="font-display text-lg text-deep-teal">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-deep-teal/60">
                  {tool.purpose}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ----------------------------------------- Certificates */}
      <Section tone="ivory" id="certificates" rule>
        <SectionHeading
          eyebrow="Certificates"
          title="Academic and professional certificates"
          description="Each certificate is reproduced from the original document, unaltered. Select a certificate to view it full size."
          align="stack"
        />
        <div className="mt-16">
          <CertificateGallery items={certificates} columns={2} />
        </div>
      </Section>
    </>
  );
}
