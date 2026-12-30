
'use client';

import { useMemo, useState } from 'react';
import { Activity, Banknote, ShoppingBag, Package } from 'lucide-react';

import { Card } from '@/components/atoms/card';
import { SectionHeading } from '@/components/atoms/section-heading';
import { KpiCard } from '@/components/molecules/kpi-card';
import { SalesFilter } from '@/components/molecules/sales-filter';
import { ChartTypeSwitcher } from '@/components/molecules/chart-type-switcher';
import { SalesChart } from '@/components/organisms/sales-chart';

import { salesData, getSalesTotals } from '@/lib/sales-data';
import { formatCurrency } from '@/lib/utils';
import type { ChartType } from '@/types/sales';

export function SalesOverview() {
  const [threshold, setThreshold] = useState(0);
  const [chartType, setChartType] = useState<ChartType>('bar');

  const filteredData = useMemo(
    () => salesData.filter(item => item.sales >= threshold),
    [threshold]
  );

  const totals = getSalesTotals();

  const filteredRevenue = filteredData.reduce(
    (sum, item) => sum + item.sales,
    0
  );

  const averageTransactionValue =
    totals.transactions > 0
      ? totals.revenue / totals.transactions
      : 0;

  const averageMonthlyRevenue =
    totals.revenue / salesData.length;

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-accent">OVERVIEW</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">
          Chocolate sales performance
        </h2>
        <p className="mt-1 text-sm text-muted">
          Sales analysis from January to August 2022.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total revenue"
          value={formatCurrency(totals.revenue)}
          note="January – August 2022"
          icon={Banknote}
        />

        <KpiCard
          label="Transactions"
          value={totals.transactions.toLocaleString('en-US')}
          note="Recorded transactions"
          icon={ShoppingBag}
        />

        <KpiCard
          label="Boxes shipped"
          value={totals.boxesShipped.toLocaleString('en-US')}
          note="Total boxes shipped"
          icon={Package}
        />

        <KpiCard
          label="Average transaction"
          value={formatCurrency(averageTransactionValue)}
          note="Revenue per transaction"
          icon={Activity}
        />
      </div>

      <Card>
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center">
          <div>
            <SectionHeading
              title="Monthly sales"
              subtitle={`${filteredData.length} of ${salesData.length} months shown · Filtered revenue ${formatCurrency(filteredRevenue)}`}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <SalesFilter
              threshold={threshold}
              onChange={setThreshold}
            />

            <ChartTypeSwitcher
              value={chartType}
              onChange={setChartType}
            />
          </div>
        </div>

        <div className="pt-5">
          <SalesChart data={filteredData} type={chartType} />
        </div>
      </Card>

      <Card>
        <SectionHeading
          title="Monthly breakdown"
          subtitle={`Average monthly revenue: ${formatCurrency(averageMonthlyRevenue)}`}
        />

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="pb-3 font-medium">Month</th>
                <th className="pb-3 font-medium">Revenue</th>
                <th className="pb-3 text-right font-medium">Transactions</th>
                <th className="pb-3 text-right font-medium">Boxes shipped</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map(row => (
                <tr
                  key={row.month}
                  className="border-t border-slate-100"
                >
                  <td className="py-3 font-medium">{row.month}</td>
                  <td className="py-3">{formatCurrency(row.sales)}</td>
                  <td className="py-3 text-right text-muted">
                    {row.transactions.toLocaleString('en-US')}
                  </td>
                  <td className="py-3 text-right text-muted">
                    {row.boxesShipped.toLocaleString('en-US')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredData.length === 0 && (
            <p className="py-8 text-center text-sm text-muted">
              No results. Reduce the minimum sales threshold.
            </p>
          )}
        </div>
      </Card>

      <p className="text-center text-xs text-slate-400">
        Data source: Kaggle Chocolate Sales dataset · Currency: USD
      </p>
    </div>
  );
}
