import { demands } from "@/content/manifesto";
import { Section } from "./section";
import { Accordion } from "./accordion";

export function Demands() {
  const { glossaryAccordion } = demands;

  return (
    <Section id="demands" title={demands.title} eyebrow="The Demands" wide>
      <p className="prose-editorial max-w-3xl">{demands.intro}</p>

      <div className="mt-10 space-y-6">
        {demands.items.map((item) => (
          <article
            key={item.number}
            className="rounded-lg border border-border bg-surface p-6 md:p-8"
          >
            <p className="label-caps text-accent-dim">Demand {item.number}</p>
            <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl font-medium text-foreground md:text-2xl">
              {item.title}
            </h3>
            <p className="prose-editorial mt-4 text-muted">{item.problem}</p>
            <div className="mt-6 border-l-2 border-accent pl-5">
              <p className="label-caps text-accent">The Demand</p>
              <p className="prose-editorial mt-2">{item.demand}</p>
            </div>
          </article>
        ))}
      </div>

      <Accordion title={glossaryAccordion.title}>
        <p className="prose-editorial text-muted">{glossaryAccordion.intro}</p>
        <dl className="mt-6 space-y-5">
          {glossaryAccordion.terms.map((entry) => (
            <div key={entry.term}>
              <dt className="font-[family-name:var(--font-ibm-plex)] text-sm font-semibold text-accent">
                {entry.term}
              </dt>
              <dd className="prose-editorial mt-1 text-base text-muted">
                {entry.definition}
              </dd>
            </div>
          ))}
        </dl>
      </Accordion>
    </Section>
  );
}
