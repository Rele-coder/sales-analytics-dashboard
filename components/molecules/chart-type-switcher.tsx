import type { ChartType } from '@/types/sales';
const options: { value: ChartType; label: string }[] = [{ value: 'bar', label: 'Bar' }, { value: 'line', label: 'Line' }, { value: 'pie', label: 'Pie' }];
export function ChartTypeSwitcher({ value, onChange }: { value: ChartType; onChange: (type: ChartType) => void }) {
  return <div className="flex rounded-lg border border-slate-200 p-1">{options.map(option => <button key={option.value} onClick={() => onChange(option.value)} className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${value === option.value ? 'bg-ink text-white' : 'text-slate-500 hover:bg-slate-50'}`}>{option.label}</button>)}</div>;
}
