import { NanoOrb } from "@/components/three";
import { Eyebrow } from "@/components/ui/Primitives";
import { Rise } from "@/components/ui/motion";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-deep-teal pt-32 text-ivory sm:pt-40">
      <div className="pointer-events-none absolute -right-24 -top-24 h-[32rem] w-[32rem] opacity-80 sm:-right-8">
        <NanoOrb particles={110} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(16,44,53,0.96)_0%,rgba(16,44,53,0.86)_40%,rgba(16,44,53,0.45)_68%,rgba(16,44,53,0.1)_88%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-ivory"
      />
      <div className="relative mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-28">
        <Rise>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </Rise>
        <Rise delay={0.08}>
          <h1 className="font-display mt-5 max-w-3xl text-[length:var(--text-h1)] leading-[1.06] text-white">
            {title}
          </h1>
        </Rise>
        {description && (
          <Rise delay={0.16}>
            <p className="prose-measure mt-6 text-base leading-relaxed text-ivory/70">
              {description}
            </p>
          </Rise>
        )}
      </div>
    </header>
  );
}
