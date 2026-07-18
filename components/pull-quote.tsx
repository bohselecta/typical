type PullQuoteProps = {
  children: React.ReactNode;
  label?: string;
};

export function PullQuote({ children, label }: PullQuoteProps) {
  return (
    <blockquote className="relative my-10 border-l-2 border-accent py-2 pl-6">
      {label && (
        <p className="label-caps mb-3 text-accent-dim">{label}</p>
      )}
      <p className="font-[family-name:var(--font-fraunces)] text-xl italic leading-relaxed text-foreground md:text-2xl">
        {children}
      </p>
    </blockquote>
  );
}
