import { coreValues } from "@/content/manifesto";
import { Section } from "./section";
import { Accordion } from "./accordion";

export function CoreValues() {
  const { osaidAccordion } = coreValues;

  return (
    <Section
      id="core-values"
      title={coreValues.title}
      eyebrow="Reality Check"
      wide
    >
      <div className="grid gap-6 md:grid-cols-1">
        {coreValues.items.map((item) => (
          <article
            key={item.number}
            className="rounded-lg border border-border bg-surface p-6 md:p-8"
          >
            <p className="label-caps text-accent-dim">Proposition {item.number}</p>
            <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl font-medium text-foreground md:text-2xl">
              {item.title}
            </h3>
            <p className="prose-editorial mt-4 text-muted">{item.myth}</p>
            <div className="mt-4 border-t border-border pt-4">
              <p className="label-caps text-accent">The Reality</p>
              <p className="prose-editorial mt-2">{item.reality}</p>
            </div>
          </article>
        ))}
      </div>

      <Accordion title={osaidAccordion.title}>
        <p className="prose-editorial text-muted">{osaidAccordion.intro}</p>
        <p className="prose-editorial mt-4 font-medium text-foreground">
          {osaidAccordion.definition}
        </p>

        <div className="mt-6">
          <p className="font-[family-name:var(--font-ibm-plex)] text-sm font-semibold text-accent">
            {osaidAccordion.preferredForm.title}
          </p>
          <p className="prose-editorial mt-2 text-muted">
            {osaidAccordion.preferredForm.intro}
          </p>
          <ol className="mt-4 space-y-4">
            {osaidAccordion.preferredForm.items.map((item, index) => (
              <li key={item.label} className="flex gap-3">
                <span className="font-[family-name:var(--font-ibm-plex)] text-sm font-semibold text-accent-dim">
                  {index + 1}.
                </span>
                <div>
                  <p className="font-[family-name:var(--font-ibm-plex)] text-sm font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="prose-editorial mt-1 text-base text-muted">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="prose-editorial mt-6 text-muted">{osaidAccordion.failures}</p>
      </Accordion>
    </Section>
  );
}
