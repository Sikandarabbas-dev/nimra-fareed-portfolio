import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Primitives";
import {
  Stagger,
  StaggerItem,
  TimelineBody,
  TimelineEntry,
  TimelineMarker,
} from "@/components/ui/motion";
import { experience, researchEngagements } from "@/content/experience";
import { softwareSkills, techniques } from "@/content/research";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional and research experience of Nimra Fareed — Physics teaching and materials-science research in nanomaterials for energy storage and photocatalysis.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Experience"
        description="Professional roles and research activity, as recorded in the curriculum vitae."
      />

      {/* ----------------------------------------- Professional */}
      <Section tone="ivory">
        <SectionHeading eyebrow="Professional" title="Positions held" align="stack" />
        <ol className="mt-16 border-l border-deep-teal/14 pl-9 sm:pl-14">
          {experience.map((entry, index) => (
            <TimelineEntry
              key={`${entry.role}-${entry.period}`}
              delay={index * 0.05}
              className="relative pb-14 last:pb-0"
            >
              <TimelineMarker className="absolute -left-9 top-2.5 h-2.5 w-2.5 rounded-full bg-ocean-teal ring-4 ring-ivory sm:-left-14 sm:ml-[1.4rem]" />
              <TimelineBody>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h2 className="font-display text-xl text-deep-teal sm:text-2xl">
                    {entry.role}
                  </h2>
                  <span className="text-xs uppercase tracking-[0.16em] text-deep-teal/45">
                    {entry.period}
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-deep-teal/65">
                  {entry.organisation} · {entry.location}
                </p>
                {entry.current && (
                  <p className="eyebrow mt-3 text-[0.58rem] text-ocean-teal">
                    Current position
                  </p>
                )}
                {entry.summary && (
                  <p className="prose-measure mt-5 text-sm leading-relaxed text-deep-teal/70">
                    {entry.summary}
                  </p>
                )}
              </TimelineBody>
            </TimelineEntry>
          ))}
        </ol>
      </Section>

      {/* ----------------------------------------- Research activity */}
      <Section tone="wash" rule>
        <SectionHeading
          eyebrow="Research activity"
          title="Laboratory and collaborative work"
          description="Research carried out during the MPhil programme and through co-authored studies."
          align="stack"
        />
        <ol className="mt-16 border-l border-deep-teal/14 pl-9 sm:pl-14">
          {researchEngagements.map((entry, index) => (
            <TimelineEntry
              key={entry.role}
              delay={index * 0.05}
              className="relative pb-14 last:pb-0"
            >
              <TimelineMarker className="absolute -left-9 top-2.5 h-2.5 w-2.5 rounded-full bg-soft-aqua ring-4 ring-[#f8f6ef] sm:-left-14 sm:ml-[1.4rem]" />
              <TimelineBody>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="font-display text-xl text-deep-teal">
                    {entry.role}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.16em] text-deep-teal/45">
                    {entry.period}
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-deep-teal/65">
                  {entry.organisation}
                </p>
                <p className="prose-measure mt-5 text-sm leading-relaxed text-deep-teal/70">
                  {entry.summary}
                </p>
              </TimelineBody>
            </TimelineEntry>
          ))}
        </ol>
      </Section>

      {/* ----------------------------------------- Capabilities */}
      <Section tone="deep" className="overflow-hidden">
        <div className="relative">
          <SectionHeading
            tone="light"
            eyebrow="Capabilities"
            title="Experimental and analytical skills"
            align="stack"
          />
          <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow text-soft-aqua/70">Laboratory techniques</p>
              <Stagger className="mt-7 flex flex-wrap gap-x-7 gap-y-4" gap={0.05}>
                {techniques.map((technique) => (
                  <StaggerItem key={technique.name}>
                    <span className="border-b border-white/20 pb-1.5 text-sm text-ivory/85">
                      {technique.abbreviation ?? technique.name}
                    </span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <div>
              <p className="eyebrow text-soft-aqua/70">Analysis software</p>
              <Stagger className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {softwareSkills.map((tool) => (
                  <StaggerItem key={tool.name}>
                    <div className="border-t border-white/15 pt-4">
                      <p className="font-display text-base text-white">
                        {tool.name}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-ivory/60">
                        {tool.purpose}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
