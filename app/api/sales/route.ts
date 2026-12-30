
import { NextResponse } from 'next/server';
import { salesData, getSalesTotals } from '@/lib/sales-data';

export async function GET() {
  return NextResponse.json({
    year: 2022,
    currency: 'USD',
    source: 'Kaggle Chocolate Sales dataset',
    totals: getSalesTotals(),
    data: salesData
  });
}
