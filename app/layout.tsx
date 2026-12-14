import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = { title: 'SketchBox | Skizzen teilen', description: 'Skizzen hochladen und per Link teilen.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="de-CH"><body>{children}</body></html>;
}
