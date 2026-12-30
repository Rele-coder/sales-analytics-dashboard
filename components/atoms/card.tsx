import type { ReactNode } from 'react';
export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-slate-100 bg-white p-5 shadow-soft ${className}`}>{children}</section>;
}
