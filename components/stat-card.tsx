type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <p className="font-[family-name:var(--font-fraunces)] text-2xl font-medium text-accent md:text-3xl">
        {value}
      </p>
      <p className="mt-2 font-[family-name:var(--font-ibm-plex)] text-xs leading-relaxed tracking-wide text-muted">
        {label}
      </p>
    </div>
  );
}
