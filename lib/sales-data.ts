
import monthlySales from '@/lib/sales-data.json';
import type { MonthlySale } from '@/types/sales';

export const salesData: MonthlySale[] = monthlySales;

export function getSalesTotals() {
  return salesData.reduce(
    (totals, item) => ({
      revenue: totals.revenue + item.sales,
      transactions: totals.transactions + item.transactions,
      boxesShipped: totals.boxesShipped + item.boxesShipped
    }),
    {
      revenue: 0,
      transactions: 0,
      boxesShipped: 0
    }
  );
}

