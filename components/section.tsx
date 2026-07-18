import { type ReactNode } from "react";

type SectionProps = {
  id: string;
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  wide?: boolean;
  className?: string;
};

export function Section({
  id,
  title,
  eyebrow,
  children,
  wide = false,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-heading` : undefined}
      className={`scroll-mt-24 py-16 md:py-24 ${className}`}
    >
      <div className={`mx-auto px-6 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        {eyebrow && (
          <p className="label-caps mb-4 text-accent">{eyebrow}</p>
        )}
        {title && (
          <h2
            id={`${id}-heading`}
            className="font-[family-name:var(--font-fraunces)] text-3xl font-medium leading-tight tracking-tight text-foreground md:text-4xl"
          >
            {title}
          </h2>
        )}
        <div className={title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}
