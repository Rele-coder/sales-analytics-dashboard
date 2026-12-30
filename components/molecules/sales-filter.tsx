export function SalesFilter({ threshold, onChange }: { threshold: number; onChange: (value: number) => void }) {
  return <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">Minimum monthly sales (R)
    <input type="number" min="0" step="1000" value={threshold} onChange={e => onChange(Math.max(0, Number(e.target.value)))} className="w-44 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-emerald-100" />
  </label>;
}
