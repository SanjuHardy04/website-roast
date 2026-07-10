import type { Metadata } from 'next';
import { Inter, Bebas_Neue } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600', '900'],
  display: 'swap',
  variable: '--font-inter',
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-bebas',
});

export const metadata: Metadata = {
  title: 'RoastMyPage | Find what\'s killing your conversions in 60 seconds',
  description: 'AI-powered website conversion audit toolkit. Get a 10-point analysis of your landing page instantly.',
  metadataBase: new URL('https://roastmypage.com'),
  openGraph: {
    type: 'website',
    siteName: 'RoastMyPage',
    title: 'RoastMyPage | Find what\'s killing your conversions in 60 seconds',
    description: 'AI-powered website conversion audit toolkit. Get a 10-point analysis of your landing page instantly.',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RoastMyPage | Find what\'s killing your conversions in 60 seconds',
    description: 'AI-powered website conversion audit toolkit. Get a 10-point analysis of your landing page instantly.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#0A0A0A] text-white">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
