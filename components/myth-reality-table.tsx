import { mythReality } from "@/content/manifesto";
import { Section } from "./section";

export function MythRealityTable() {
  return (
    <Section id="myth-reality" title={mythReality.title} eyebrow="Quick-Scan" wide>
      <div className="hidden overflow-hidden rounded-lg border border-border md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-surface">
              <th className="label-caps px-6 py-4 text-muted">The Corporate Myth</th>
              <th className="label-caps px-6 py-4 text-accent">The Developer Reality</th>
            </tr>
          </thead>
          <tbody>
            {mythReality.rows.map((row, index) => (
              <tr
                key={row.myth}
                className={index % 2 === 0 ? "bg-surface/40" : "bg-transparent"}
              >
                <td className="border-r border-border px-6 py-5 align-top">
                  <p className="font-[family-name:var(--font-fraunces)] text-lg font-medium text-foreground">
                    &ldquo;{row.myth}&rdquo;
                  </p>
                </td>
                <td className="px-6 py-5 align-top">
                  <p className="prose-editorial text-base">{row.reality}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4 md:hidden">
        {mythReality.rows.map((row) => (
          <article
            key={row.myth}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <p className="label-caps text-muted">The Corporate Myth</p>
            <p className="mt-2 font-[family-name:var(--font-fraunces)] text-lg font-medium text-foreground">
              &ldquo;{row.myth}&rdquo;
            </p>
            <p className="label-caps mt-4 text-accent">The Developer Reality</p>
            <p className="prose-editorial mt-2 text-base">{row.reality}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
