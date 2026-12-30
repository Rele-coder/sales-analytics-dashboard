'use client';
import { useMemo, useState } from 'react';
import { Activity, Banknote, ShoppingBag, TrendingUp } from 'lucide-react';
import { Card } from '@/components/atoms/card';
import { SectionHeading } from '@/components/atoms/section-heading';
import { KpiCard } from '@/components/molecules/kpi-card';
import { YearSelector } from '@/components/molecules/year-selector';
import { SalesFilter } from '@/components/molecules/sales-filter';
import { ChartTypeSwitcher } from '@/components/molecules/chart-type-switcher';
import { SalesChart } from '@/components/organisms/sales-chart';
import { availableYears, getYearTotals, salesByYear } from '@/lib/sales-data';
import { formatCurrency } from '@/lib/utils';
import type { ChartType, SalesYear } from '@/types/sales';
export function SalesOverview() {
  const [year, setYear] = useState<SalesYear>(2024);
  const [threshold, setThreshold] = useState(0);
  const [chartType, setChartType] = useState<ChartType>('bar');
  const allData = salesByYear[year];
  const filteredData = useMemo(() => allData.filter(item => item.sales >= threshold), [allData, threshold]);
  const totals = getYearTotals(year);
  const filteredRevenue = filteredData.reduce((sum, item) => sum + item.sales, 0);
  const average = totals.revenue / allData.length;
  const previousYear = year > 2022 ? getYearTotals((year - 1) as SalesYear).revenue : null;
  const growth = previousYear ? ((totals.revenue - previousYear) / previousYear) * 100 : null;
  return <div className="space-y-7">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-medium text-accent">OVERVIEW</p><h2 className="mt-1 text-2xl font-bold tracking-tight">Sales performance</h2><p className="mt-1 text-sm text-muted">Explore monthly revenue across three years.</p></div><YearSelector year={year} onChange={setYear}/></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard label="Total sales" value={formatCurrency(totals.revenue)} note={`Full year ${year}`} icon={Banknote}/>
      <KpiCard label="Orders" value={totals.orders.toLocaleString('en-ZA')} note="Orders recorded in mock data" icon={ShoppingBag}/>
      <KpiCard label="Monthly average" value={formatCurrency(average)} note="Average revenue per month" icon={Activity}/>
      <KpiCard label="Year-on-year growth" value={growth === null ? '—' : `${growth.toFixed(1)}%`} note={growth === null ? 'No prior year in this view' : 'Compared with previous year'} icon={TrendingUp}/>
    </div>
    <Card>
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center"><div><SectionHeading title={`${year} monthly sales`} subtitle={`${filteredData.length} of 12 months shown · Filtered revenue ${formatCurrency(filteredRevenue)}`}/></div><div className="flex flex-col gap-3 sm:flex-row sm:items-end"><SalesFilter threshold={threshold} onChange={setThreshold}/><ChartTypeSwitcher value={chartType} onChange={setChartType}/></div></div>
      <div className="pt-5"><SalesChart data={filteredData} type={chartType}/></div>
    </Card>
    <Card>
      <SectionHeading title="Monthly breakdown" subtitle="Sales and order volume for the selected year."/>
      <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[420px] text-left text-sm"><thead className="text-xs uppercase tracking-wide text-slate-400"><tr><th className="pb-3 font-medium">Month</th><th className="pb-3 font-medium">Sales</th><th className="pb-3 text-right font-medium">Orders</th></tr></thead><tbody>{filteredData.map(row => <tr key={row.month} className="border-t border-slate-100"><td className="py-3 font-medium">{row.month}</td><td className="py-3">{formatCurrency(row.sales)}</td><td className="py-3 text-right text-muted">{row.orders}</td></tr>)}</tbody></table>{filteredData.length === 0 && <p className="py-8 text-center text-sm text-muted">No results. Reduce the minimum sales threshold.</p>}</div>
    </Card>
    <p className="text-center text-xs text-slate-400">Demo dashboard · Illustrative mock sales data · ZAR</p>
  </div>;
}
