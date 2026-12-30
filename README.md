# Sales Analytics Dashboard

A responsive sales dashboard built with **Next.js 15 (App Router), TypeScript, Tailwind CSS and Recharts**. It demonstrates Atomic Design, year selection, threshold filtering, and interactive bar, line and pie charts.

## Features
- Sales overview for 2022, 2023 and 2024, with monthly totals and KPI cards.
- Switch between bar, line and pie visualizations.
- Set a minimum monthly sales threshold to filter chart data.
- Mock API endpoint at `/api/sales?year=2024` (also supports 2022 and 2023).
- Responsive layout and reusable components organized using Atomic Design.

## Data note
The figures are **illustrative mock data**, not downloaded Kaggle records and not actual company sales. The data model is inspired by the monthly sales fields commonly used in retail/superstore datasets. One possible reference dataset is [SuperStore Sales Dataset on Kaggle](https://www.kaggle.com/datasets/timchant/supstore-dataset-2019-2022/data), which is described as covering 2019–2022; it does not provide the full 2022–2024 period required by this demo. Review the dataset license and columns before using it. To use actual records, download the CSV, aggregate its `Order Date` and `Sales` fields by month/year, and replace `lib/sales-data.ts`. Do not present these example figures as sourced Kaggle observations.

## Tech stack
- Next.js 15 App Router
- React 19 + TypeScript
- Tailwind CSS 3
- Recharts
- Lucide React icons

## Getting started
### Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

### Install and run
```bash
npm install
npm run dev
```
Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

### Production build
```bash
npm run build
npm start
```

## Project structure
```text
app/
  api/sales/route.ts       # Mock JSON API
  dashboard/page.tsx       # Dashboard page composition
  globals.css
  layout.tsx
  page.tsx                 # Redirects to /dashboard
components/
  atoms/
    card.tsx
    section-heading.tsx
  molecules/
    chart-type-switcher.tsx
    kpi-card.tsx
    sales-filter.tsx
    year-selector.tsx
  organisms/
    sales-chart.tsx
    sales-overview.tsx
lib/
  sales-data.ts            # Typed mock monthly sales data
  utils.ts
types/
  sales.ts
```

## Atomic Design mapping
- **Atoms:** `Card`, `SectionHeading` — smallest reusable UI elements.
- **Molecules:** `KpiCard`, `YearSelector`, `SalesFilter`, `ChartTypeSwitcher` — combinations of atoms and controls.
- **Organisms:** `SalesOverview`, `SalesChart` — complete dashboard sections.
- **Page:** `app/dashboard/page.tsx` composes organisms into the dashboard route.

## API integration enhancement
The `/api/sales` route is a mock API and currently reads from local data. Replace its data source with a database or external service. Keep external API keys in server-only environment variables (never expose secrets through `NEXT_PUBLIC_*`). The dashboard can then load data from this route using `fetch('/api/sales?year=2024')`.

## Possible next steps
1. Import a real, licensed Kaggle CSV and map its fields to `MonthlySale`.
2. Add date-range and product/category filters.
3. Add loading, error and empty states for a live API.
4. Add tests for data aggregation and filter behavior.
