import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Sales Analytics | Dashboard', description: 'Yearly sales analytics dashboard built with Next.js and Recharts.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
