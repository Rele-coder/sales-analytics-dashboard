import { NextRequest, NextResponse } from 'next/server';
import { availableYears, salesByYear } from '@/lib/sales-data';
import type { SalesYear } from '@/types/sales';
export async function GET(request: NextRequest) {
  const rawYear = Number(request.nextUrl.searchParams.get('year') ?? '2024');
  if (!availableYears.includes(rawYear as SalesYear)) {
    return NextResponse.json({ error: 'Year must be 2022, 2023 or 2024.' }, { status: 400 });
  }
  return NextResponse.json({ year: rawYear, currency: 'ZAR', source: 'mock-data', data: salesByYear[rawYear as SalesYear] });
}
