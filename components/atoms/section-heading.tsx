export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return <div><h2 className="text-base font-semibold text-ink">{title}</h2>{subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}</div>;
}
