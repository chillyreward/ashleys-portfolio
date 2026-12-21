import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ashley | Biosystems engineering and web development',
  description:
    'Portfolio of Ashley: Biosystems Engineering student at the University of Nairobi and web developer.',
  openGraph: {
    title: 'Ashley | Biosystems engineering and web development',
    description: 'Biosystems Engineering student at the University of Nairobi and web developer.',
    type: 'website',
  },
};
export const viewport: Viewport = { themeColor: '#1F120A' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
