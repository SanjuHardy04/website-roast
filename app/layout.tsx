import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import '@/styles/globals.css';
import '@/styles/animations.css';
import '@/styles/report.css';

export const metadata: Metadata = {
  title: 'RoastMyPage | Find what\'s killing your conversions in 60 seconds',
  description: 'AI-powered website conversion audit toolkit. Get a 10-point analysis of your landing page instantly.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;900&display=swap" rel="stylesheet" />
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </head>
      <body className="min-h-screen flex flex-col font-body bg-background text-text-primary selection:bg-accent selection:text-white scroll-smooth">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
