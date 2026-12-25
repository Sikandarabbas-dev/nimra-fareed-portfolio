import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { InteractiveLattice } from "@/components/three";
import {
  Eyebrow,
  Numeral,
  Section,
  SectionHeading,
} from "@/components/ui/Primitives";
import {
  Rise,
  RuleWipe,
  SoftFade,
  Stagger,
  StaggerItem,
} from "@/components/ui/motion";
import {
  researchInterests,
  techniques,
  thesis,
  type Technique,
} from "@/content/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "MPhil research on the hydrothermal synthesis of Al-doped Co3O4 nanoparticles for supercapacitors — background, objectives, synthesis approach and characterisation techniques.",
};

const categories: Technique["category"][] = [
  "Structural",
  "Optical & Vibrational",
  "Electrochemical",
  "Analysis",
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Hydrothermally synthesised doped metal oxides for supercapacitors and photocatalysis."
        description="The MPhil thesis and the research methods behind it, from synthesis through to electrochemical evaluation."
      />

      {/* ----------------------------------------- Thesis + 3D */}
      <Section tone="ivory">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
          <Rise>
            <Eyebrow>MPhil thesis</Eyebrow>
            <h2 className="font-display mt-6 text-[length:var(--text-h2)] leading-[1.16] text-deep-teal">
              {thesis.title}
            </h2>
            <p className="mt-5 text-sm text-deep-teal/55">
              {thesis.degree} · {thesis.institution} · {thesis.period}
            </p>
            <div className="prose-measure mt-9 space-y-6 text-[0.98rem] leading-relaxed text-deep-teal/75">
              {thesis.background.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Rise>

          {/* Open stage rather than a framed panel */}
          <SoftFade delay={0.1}>
            <div className="relative aspect-square">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(98,182,176,0.16),transparent_68%)]"
              />
              <InteractiveLattice />
              <p className="pointer-events-none absolute bottom-2 left-0 right-0 text-center text-xs text-deep-teal/45">
                Spinel-type lattice model — drag to rotate
              </p>
            </div>
          </SoftFade>
        </div>
      </Section>

      {/* ----------------------------------------- Objectives */}
      <Section tone="deep" className="overflow-hidden">
        <div className="relative">
          <SectionHeading
            tone="light"
            eyebrow="Objectives"
            title="What the study set out to establish"
            align="stack"
          />
          <Stagger
            as="ol"
            className="mt-16 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {thesis.objectives.map((objective, index) => (
              <StaggerItem key={objective}>
                <div className="border-t border-white/15 pt-5">
                  <Numeral n={index + 1} tone="light" className="text-sm" />
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/85">
                    {objective}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* ----------------------------------------- Synthesis */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Rise>
            <Eyebrow>Synthesis approach</Eyebrow>
            <h2 className="font-display mt-6 text-[length:var(--text-h2)] leading-[1.16] text-deep-teal">
              {thesis.synthesis.method}
            </h2>
          </Rise>
          <Rise delay={0.08}>
            <p className="prose-measure text-[0.98rem] leading-relaxed text-deep-teal/75">
              {thesis.synthesis.description}
            </p>
            <p className="eyebrow mt-12 text-ocean-teal">
              Parameters under control
            </p>
            <Stagger className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-3">
              {[
                { step: "Temperature", note: "Governs crystallinity and growth" },
                { step: "Reaction time", note: "Governs particle size and uniformity" },
                { step: "Precursor chemistry", note: "Governs dopant incorporation" },
              ].map((stage, index) => (
                <StaggerItem key={stage.step}>
                  <div className="border-t border-deep-teal/12 pt-4">
                    <Numeral n={index + 1} className="text-sm" />
                    <p className="mt-2.5 text-sm font-medium text-deep-teal">
                      {stage.step}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-deep-teal/55">
                      {stage.note}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </Rise>
        </div>
      </Section>

      {/* ----------------------------------------- Techniques */}
      <Section tone="wash" rule>
        <SectionHeading
          eyebrow="Characterisation"
          title="Techniques and what they resolve"
          description="The experimental methods used across the thesis and collaborative studies, grouped by what they measure."
          align="stack"
        />
        <div className="mt-16 space-y-14">
          {categories.map((category) => {
            const group = techniques.filter((t) => t.category === category);
            if (group.length === 0) return null;
            return (
              <div key={category}>
                <RuleWipe />
                <div className="grid gap-6 pt-7 lg:grid-cols-[240px_1fr] lg:gap-10">
                  <h3 className="font-display text-lg text-deep-teal/55">
                    {category}
                  </h3>
                  <Stagger className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                    {group.map((technique) => (
                      <StaggerItem key={technique.name}>
                        <div className="flex items-baseline gap-2.5">
                          <h4 className="font-display text-base text-deep-teal">
                            {technique.name}
                          </h4>
                          {technique.abbreviation && (
                            <span className="text-[0.65rem] font-semibold tracking-[0.1em] text-ocean-teal">
                              {technique.abbreviation}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-deep-teal/60">
                          {technique.purpose}
                        </p>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ----------------------------------------- Interests */}
      <Section tone="ivory">
        <SectionHeading
          eyebrow="Research interests"
          title="Directions of ongoing interest"
          align="stack"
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

        <Rise delay={0.08}>
          <p className="mt-16 max-w-3xl border-l border-ocean-teal/25 pl-6 text-sm leading-relaxed text-deep-teal/55">
            {thesis.note}
          </p>
        </Rise>
      </Section>
    </>
  );
}
