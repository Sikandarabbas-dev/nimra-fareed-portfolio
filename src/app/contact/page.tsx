import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionHeading } from "@/components/ui/Primitives";
import { SoftFade, Stagger, StaggerItem } from "@/components/ui/motion";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Professional contact details for Nimra Fareed — research collaboration, academic enquiries and publication queries.",
};

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    note: "Preferred for research and collaboration enquiries",
  },
  {
    label: "Telephone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    note: "Pakistan Standard Time (UTC+5)",
  },
  {
    label: "Location",
    value: profile.location,
    note: "Available for remote collaboration",
  },
];

const topics = [
  "Research collaboration in nanomaterials and energy storage",
  "Questions about published work or methodology",
  "Academic and research positions",
  "Invitations to contribute to joint studies",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch."
        description="For research collaboration, questions about published work, or academic enquiries."
      />

      {/* Open editorial layout — rules and whitespace, no decorative backdrop */}
      <section className="relative isolate overflow-hidden bg-ivory">
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
            <SoftFade>
              <SectionHeading
                eyebrow="Contact details"
                title="Direct channels"
                align="stack"
              />
              <ul className="mt-12">
                {channels.map((channel) => {
                  const body = (
                    <>
                      <p className="eyebrow text-ocean-teal/70">
                        {channel.label}
                      </p>
                      <p className="font-display mt-3 break-words text-xl text-deep-teal transition-colors duration-500 group-hover:text-ocean-teal sm:text-2xl">
                        {channel.value}
                      </p>
                      <p className="mt-2 text-sm text-deep-teal/50">
                        {channel.note}
                      </p>
                    </>
                  );
                  return (
                    <li
                      key={channel.label}
                      className="border-t border-deep-teal/12 py-7 last:border-b"
                    >
                      {channel.href ? (
                        <a href={channel.href} className="group block">
                          {body}
                        </a>
                      ) : (
                        <div>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </SoftFade>

            <SoftFade delay={0.12} className="lg:pt-6">
              <p className="eyebrow text-ocean-teal">Enquiries welcome</p>
              <h2 className="font-display mt-5 text-2xl leading-snug text-deep-teal sm:text-3xl">
                What I am glad to hear about
              </h2>
              <Stagger className="mt-9">
                {topics.map((topic) => (
                  <StaggerItem key={topic}>
                    <div className="flex items-start gap-4 border-t border-deep-teal/10 py-4 text-sm leading-relaxed text-deep-teal/70">
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-soft-aqua" />
                      {topic}
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
              <a
                href={`mailto:${profile.email}`}
                className="mt-11 inline-flex items-center gap-2 rounded-full bg-deep-teal px-6 py-3 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-ocean-teal"
              >
                Send an email
                <span aria-hidden="true">→</span>
              </a>
            </SoftFade>
          </div>
        </div>
      </section>
    </>
  );
}
