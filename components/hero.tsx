import { hero } from "@/content/manifesto";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col justify-center px-6 py-24"
    >
      <div className="mx-auto max-w-3xl">
        <p className="label-caps mb-6 text-accent">
          A Manifesto Against Tech-Bro Oligarchy
        </p>
        <h1 className="font-[family-name:var(--font-fraunces)] text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          {hero.headline}
        </h1>
        <p className="prose-editorial mt-8 max-w-2xl text-muted">
          {hero.subheadline}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          {hero.ctas.map((cta) => (
            <a
              key={cta.href}
              href={cta.href}
              className="inline-flex items-center justify-center rounded-sm border border-accent bg-accent/10 px-6 py-3 font-[family-name:var(--font-ibm-plex)] text-sm font-medium tracking-wide text-accent transition-colors hover:bg-accent/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {cta.label}
            </a>
          ))}
        </div>
      </div>

      <a
        href="#open-letter"
        aria-label="Scroll to open letter"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-accent"
      >
        <span className="label-caps block text-center">Scroll</span>
        <span aria-hidden="true" className="mt-1 block text-center">
          ↓
        </span>
      </a>
    </section>
  );
}
