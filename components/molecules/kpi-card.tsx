import { ArrowUpRight } from 'lucide-react';
import type { ElementType } from 'react';
import { Card } from '@/components/atoms/card';
export function KpiCard({ label, value, note, icon: Icon }: { label: string; value: string; note: string; icon: ElementType }) {
  return <Card><div className="flex items-start justify-between"><div><p className="text-sm text-muted">{label}</p><p className="mt-3 text-2xl font-bold tracking-tight text-ink">{value}</p></div><span className="rounded-xl bg-emerald-50 p-3 text-accent"><Icon size={20}/></span></div><p className="mt-3 flex items-center gap-1 text-xs text-accent"><ArrowUpRight size={14}/>{note}</p></Card>;
}
