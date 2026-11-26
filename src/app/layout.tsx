import type { Metadata, Viewport } from 'next';
import { site, safeUrl } from '@/data/site';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import './globals.css';

const website = safeUrl(site.websiteUrl);

export const metadata: Metadata = {
  ...(website && website.startsWith('https://')
    ? { metadataBase: new URL(website), alternates: { canonical: '/' } }
    : {}),
  title: {
    default: `${site.name} — Backend Engineering, AI/ML & Generative AI`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — Backend Engineering, AI/ML & Generative AI`,
    description: site.description,
    type: 'website',
    locale: 'en_IN',
    ...(website
      ? {
          images: [
            {
              url: `${website.replace(/\/$/, '')}/og-image.png`,
              width: 1200,
              height: 630,
              alt: `${site.name} — Backend Engineering & Applied AI Portfolio`,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
  },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#07080c',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
