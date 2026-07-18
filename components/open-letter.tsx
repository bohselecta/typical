import { openLetter } from "@/content/manifesto";
import { Section } from "./section";
import { Accordion } from "./accordion";

export function OpenLetter() {
  const { grifters, trenches, receiptsAccordion } = openLetter;

  return (
    <Section id="open-letter" title={openLetter.title} eyebrow="Open Letter">
      <div className="prose-editorial">
        {openLetter.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>

      <article className="mt-12">
        <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-foreground">
          {grifters.title}
        </h3>
        <div className="prose-editorial mt-4">
          <p>{grifters.intro}</p>
          <p>{grifters.bridge}</p>
        </div>

        <ul className="mt-6 space-y-4">
          {grifters.figures.map((figure) => (
            <li
              key={figure.name}
              className="rounded-lg border border-border bg-surface p-5"
            >
              <p className="font-[family-name:var(--font-ibm-plex)] text-sm font-semibold text-accent">
                {figure.name}
              </p>
              <p className="prose-editorial mt-2 text-base">{figure.description}</p>
            </li>
          ))}
        </ul>

        <p className="prose-editorial mt-6">{grifters.closing}</p>
      </article>

      <article className="mt-12">
        <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-foreground">
          {trenches.title}
        </h3>
        <div className="prose-editorial mt-4">
          {trenches.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </article>

      <Accordion title={receiptsAccordion.title}>
        <ul className="space-y-4">
          {receiptsAccordion.items.map((item) => (
            <li key={item.label}>
              <p className="font-[family-name:var(--font-ibm-plex)] text-sm font-semibold text-accent">
                {item.label}
              </p>
              <p className="prose-editorial mt-1 text-base text-muted">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </Accordion>
    </Section>
  );
}
