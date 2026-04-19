import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Península Manzano | Inversión Premium en Villa La Angostura',
  description: 'Descubra la exclusividad en el corazón de la Patagonia. 24 unidades de lujo con vistas al Lago Nahuel Huapi.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="antialiased text-stone-900 bg-stone-50">
        {children}
      </body>
    </html>
  );
}
