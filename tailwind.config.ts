import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#17211f', muted: '#71807b', canvas: '#f5f7f5', accent: '#167d65' }, boxShadow: { soft: '0 10px 35px rgba(24,45,37,.06)' } } }, plugins: [] };
export default config;
