import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';
import Analytics from '@/components/Analytics';
import { siteConfig } from '@/content/site';

const headingFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap'
});

const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap'
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brand.name} | Discipline forged. Results tracked.`,
    template: `%s | ${siteConfig.brand.name}`
  },
  description: siteConfig.brand.description,
  metadataBase: new URL('https://fitfuel.co.za'),
  openGraph: {
    title: siteConfig.brand.name,
    description: siteConfig.brand.description,
    url: 'https://fitfuel.co.za',
    siteName: siteConfig.brand.name,
    images: [{ url: '/fitfuel-logo-v2.png', width: 1200, height: 630 }],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.brand.name,
    description: siteConfig.brand.description
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <Analytics />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
