import { Button } from "@/components/ui/Primitives";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-deep-teal text-ivory">
      <div className="relative mx-auto max-w-2xl px-5 py-32 text-center sm:px-8">
        <p className="eyebrow text-soft-aqua">Error 404</p>
        <h1 className="font-display mt-5 text-[length:var(--text-h1)] leading-tight">
          This page could not be found.
        </h1>
        <p className="mt-5 text-ivory/65">
          The page you are looking for may have moved or no longer exists.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/" variant="light">
            Return home
          </Button>
        </div>
      </div>
    </section>
  );
}
