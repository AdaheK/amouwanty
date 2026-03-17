import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AMOUWANTY',
  description: 'Coopérative agro-alimentaire engagée pour la valorisation des produits locaux.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
