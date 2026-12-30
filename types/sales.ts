export type ChartType = 'bar' | 'line' | 'pie';

export type MonthlySale = {
  month: string;
  sales: number;
  transactions: number;
  boxesShipped: number;
};