import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { OpenLetter } from "@/components/open-letter";
import { CoreValues } from "@/components/core-values";
import { MythRealityTable } from "@/components/myth-reality-table";
import { FollowTheMoney } from "@/components/follow-the-money";
import { Demands } from "@/components/demands";
import { FinalWord } from "@/components/final-word";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:font-[family-name:var(--font-ibm-plex)] focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <OpenLetter />
        <CoreValues />
        <MythRealityTable />
        <FollowTheMoney />
        <Demands />
        <FinalWord />
      </main>
      <SiteFooter />
    </>
  );
}
