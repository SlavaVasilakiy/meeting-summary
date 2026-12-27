import './globals.css';
import type { Metadata } from 'next';
import { getInitialPreferences } from '../lib/initial-preferences';

export const metadata: Metadata = {
  title: 'Meeting Summary',
  description: 'Краткие итоги встреч и список задач',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { initialLanguage, initialTheme } = await getInitialPreferences();
  return (
    <html lang={initialLanguage} data-theme={initialTheme}>
      <body>{children}</body>
    </html>
  );
}
