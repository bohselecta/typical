import { historicalContextAccordion } from "@/content/manifesto";
import { Accordion } from "./accordion";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-3xl px-6">
        <Accordion title={historicalContextAccordion.title}>
          <ul className="space-y-4">
            {historicalContextAccordion.items.map((item) => (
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

        <p className="label-caps mt-10 text-center text-muted">
          The Illusion of the Gate — Typical
        </p>
      </div>
    </footer>
  );
}
