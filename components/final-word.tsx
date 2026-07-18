import { finalWord } from "@/content/manifesto";
import { PullQuote } from "./pull-quote";

export function FinalWord() {
  return (
    <section id="final-word" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <PullQuote label={finalWord.label}>{finalWord.quote}</PullQuote>
      </div>
    </section>
  );
}
