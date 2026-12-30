'use client';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { ChartType, MonthlySale } from '@/types/sales';
import { formatCompactCurrency, formatCurrency } from '@/lib/utils';
const pieColors = ['#167d65','#42a58a','#86cbb5','#b6dfd1','#e2b66f','#d88b62','#7c91bd','#9a83b8','#d28ca7','#8b9b73','#d3a85e','#6f9fb1'];
export function SalesChart({ data, type }: { data: MonthlySale[]; type: ChartType }) {
  if (!data.length) return <div className="flex h-80 items-center justify-center text-sm text-muted">No months meet this threshold. Try a lower amount.</div>;
  return <div className="h-80 w-full">
    <ResponsiveContainer width="100%" height="100%">
      {type === 'bar' ? <BarChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}><CartesianGrid vertical={false} strokeDasharray="3 3"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#71807b', fontSize: 12 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: '#71807b', fontSize: 11 }} tickFormatter={formatCompactCurrency} width={66}/><Tooltip formatter={(v) => formatCurrency(Number(v))}/><Bar dataKey="sales" name="Sales" fill="#167d65" radius={[6,6,0,0]} maxBarSize={34}/></BarChart>
      : type === 'line' ? <LineChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}><CartesianGrid vertical={false} strokeDasharray="3 3"/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#71807b', fontSize: 12 }}/><YAxis axisLine={false} tickLine={false} tick={{ fill: '#71807b', fontSize: 11 }} tickFormatter={formatCompactCurrency} width={66}/><Tooltip formatter={(v) => formatCurrency(Number(v))}/><Line type="monotone" dataKey="sales" name="Sales" stroke="#167d65" strokeWidth={3} dot={{ r: 4, fill: '#167d65' }} activeDot={{ r: 6 }}/></LineChart>
      : <PieChart><Tooltip formatter={(v) => formatCurrency(Number(v))}/><Pie data={data} dataKey="sales" nameKey="month" cx="50%" cy="50%" innerRadius={66} outerRadius={112} paddingAngle={2}>{data.map((entry, index) => <Cell key={entry.month} fill={pieColors[index % pieColors.length]}/>)}</Pie></PieChart>}
    </ResponsiveContainer>
  </div>;
}
