import { followTheMoney } from "@/content/manifesto";
import { Section } from "./section";
import { StatCard } from "./stat-card";
import { PullQuote } from "./pull-quote";
import { Accordion } from "./accordion";

export function FollowTheMoney() {
  const { superPac, lobbying, darkMoneyAccordion, video } = followTheMoney;

  return (
    <Section
      id="follow-the-money"
      title={followTheMoney.title}
      eyebrow="Follow the Money"
      wide
    >
      <p className="prose-editorial max-w-3xl">{followTheMoney.intro}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {followTheMoney.stats.map((stat) => (
          <StatCard key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>

      <article className="mt-12">
        <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-foreground">
          {superPac.title}
        </h3>
        <p className="prose-editorial mt-4">{superPac.intro}</p>
        <ul className="mt-6 space-y-4">
          {superPac.items.map((item) => (
            <li
              key={item.label}
              className="rounded-lg border border-border bg-surface p-5"
            >
              <p className="font-[family-name:var(--font-ibm-plex)] text-sm font-semibold text-accent">
                {item.label}
              </p>
              <p className="prose-editorial mt-2 text-base">{item.text}</p>
            </li>
          ))}
        </ul>
      </article>

      <article className="mt-12">
        <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-foreground">
          {lobbying.title}
        </h3>
        <p className="prose-editorial mt-4">{lobbying.intro}</p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="label-caps text-accent">{lobbying.insurgents.title}</p>
            <ul className="prose-editorial mt-4 list-disc space-y-2 pl-5">
              {lobbying.insurgents.items.map((item) => (
                <li key={item.slice(0, 30)}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="label-caps text-accent">{lobbying.incumbents.title}</p>
            <ul className="prose-editorial mt-4 list-disc space-y-2 pl-5">
              {lobbying.incumbents.items.map((item) => (
                <li key={item.slice(0, 30)}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <PullQuote label="The Bottom Line">{followTheMoney.bottomLine}</PullQuote>

      <Accordion title={darkMoneyAccordion.title}>
        <p className="prose-editorial text-muted">{darkMoneyAccordion.text}</p>
      </Accordion>

      <div className="mt-12">
        <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-medium text-foreground">
          {video.title}
        </h3>
        <div className="mt-4 aspect-video overflow-hidden rounded-lg border border-border bg-surface">
          <iframe
            src={`https://www.youtube.com/embed/${video.embedId}`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
        <p className="mt-3">
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-ibm-plex)] text-sm text-accent underline-offset-4 hover:underline"
          >
            Watch on YouTube
          </a>
        </p>
      </div>
    </Section>
  );
}
