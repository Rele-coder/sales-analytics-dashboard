import type { SalesYear } from '@/types/sales';
export function YearSelector({ year, onChange }: { year: SalesYear; onChange: (year: SalesYear) => void }) {
  return <div className="inline-flex rounded-xl bg-slate-100 p-1" aria-label="Select sales year">{([2022, 2023, 2024] as SalesYear[]).map(y => <button key={y} onClick={() => onChange(y)} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${year === y ? 'bg-white text-accent shadow-sm' : 'text-slate-500 hover:text-ink'}`}>{y}</button>)}</div>;
}
