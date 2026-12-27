import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const SITE_URL = 'https://uaeprices.livemereja.uk';

export const metadata: Metadata = {
  title: 'UAE PriceCompare - Real-Time Price Comparison',
  description: 'Compare prices across major UAE supermarkets and find the best deals on groceries every day.',
  canonical: `${SITE_URL}/`,
  openGraph: {
    title: 'UAE PriceCompare - Real-Time Price Comparison',
    description: 'Compare prices across major UAE supermarkets and find the best deals on groceries every day.',
    type: 'website',
    url: `${SITE_URL}/`,
    siteName: 'UAE PriceCompare',
  },
};

const organizationJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Live Mereja',
  url: 'https://livemereja.uk',
  logo: 'https://livemereja.uk/LM-logo.png',
  sameAs: [SITE_URL],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
