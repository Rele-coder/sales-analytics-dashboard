import type { MonthlySale, SalesYear } from '@/types/sales';

// Illustrative mock figures only; not copied Kaggle observations.
export const salesByYear: Record<SalesYear, MonthlySale[]> = {
  2022: [
    { month: 'Jan', sales: 18400, orders: 142 }, { month: 'Feb', sales: 19200, orders: 151 },
    { month: 'Mar', sales: 21800, orders: 166 }, { month: 'Apr', sales: 20500, orders: 158 },
    { month: 'May', sales: 23900, orders: 181 }, { month: 'Jun', sales: 24600, orders: 187 },
    { month: 'Jul', sales: 23100, orders: 176 }, { month: 'Aug', sales: 25800, orders: 194 },
    { month: 'Sep', sales: 26700, orders: 201 }, { month: 'Oct', sales: 28400, orders: 216 },
    { month: 'Nov', sales: 31200, orders: 238 }, { month: 'Dec', sales: 35800, orders: 271 }
  ],
  2023: [
    { month: 'Jan', sales: 22100, orders: 169 }, { month: 'Feb', sales: 23500, orders: 177 },
    { month: 'Mar', sales: 24900, orders: 188 }, { month: 'Apr', sales: 24300, orders: 183 },
    { month: 'May', sales: 27100, orders: 204 }, { month: 'Jun', sales: 28600, orders: 215 },
    { month: 'Jul', sales: 27900, orders: 209 }, { month: 'Aug', sales: 30200, orders: 226 },
    { month: 'Sep', sales: 31800, orders: 239 }, { month: 'Oct', sales: 33700, orders: 251 },
    { month: 'Nov', sales: 36900, orders: 278 }, { month: 'Dec', sales: 42100, orders: 316 }
  ],
  2024: [
    { month: 'Jan', sales: 26800, orders: 201 }, { month: 'Feb', sales: 27900, orders: 209 },
    { month: 'Mar', sales: 30200, orders: 224 }, { month: 'Apr', sales: 29400, orders: 218 },
    { month: 'May', sales: 32800, orders: 243 }, { month: 'Jun', sales: 34100, orders: 252 },
    { month: 'Jul', sales: 33600, orders: 248 }, { month: 'Aug', sales: 36200, orders: 267 },
    { month: 'Sep', sales: 37900, orders: 279 }, { month: 'Oct', sales: 40200, orders: 296 },
    { month: 'Nov', sales: 44800, orders: 329 }, { month: 'Dec', sales: 49600, orders: 361 }
  ]
};

export const availableYears: SalesYear[] = [2022, 2023, 2024];
export function getYearTotals(year: SalesYear) {
  return salesByYear[year].reduce((totals, item) => ({
    revenue: totals.revenue + item.sales,
    orders: totals.orders + item.orders
  }), { revenue: 0, orders: 0 });
}
