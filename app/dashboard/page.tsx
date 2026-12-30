import { BarChart3, Bell, CircleHelp } from 'lucide-react';
import { SalesOverview } from '@/components/organisms/sales-overview';
export default function DashboardPage() {
  return <main className="min-h-screen"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"><div className="flex items-center gap-3"><span className="rounded-xl bg-emerald-50 p-2 text-accent"><BarChart3 size={22}/></span><div><p className="font-bold tracking-tight">Northstar<span className="text-accent">.</span></p><p className="text-[11px] text-muted">SALES ANALYTICS</p></div></div><div className="flex items-center gap-4 text-slate-400"><CircleHelp size={18}/><Bell size={18}/><span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-accent">NS</span></div></div></header><div className="mx-auto max-w-7xl px-5 py-8 lg:px-8"><SalesOverview/></div></main>;
}
