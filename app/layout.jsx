import './globals.css';
import InPageLinkNavigation from '../components/InPageLinkNavigation';
import SiteUtilities from '../components/SiteUtilities';

export const metadata = {
  title: 'Free Benefits Insider — Find Benefits & Assistance',
  description: 'Free Benefits Insider: independent information to explore benefit programs, resources by state, and helpful guides.',
  metadataBase: new URL('https://freebenefitsinsider.com'),
  icons: {
    icon: '/assets/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Free Benefits Insider',
    title: 'Free Benefits Insider — Find Benefits & Assistance',
    description: 'Free Benefits Insider: independent information to explore benefit programs, resources by state, and helpful guides.',
    images: [
      {
        url: '/assets/social-share.jpg',
        secureUrl: 'https://freebenefitsinsider.com/assets/social-share.jpg',
        width: 1200,
        height: 630,
        alt: 'Free Benefits Insider',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Benefits Insider — Find Benefits & Assistance',
    description: 'Free Benefits Insider: independent information to explore benefit programs, resources by state, and helpful guides.',
    images: ['/assets/social-share.jpg'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://freebenefitsinsider.com/#organization',
      name: 'Free Benefits Insider',
      url: 'https://freebenefitsinsider.com/',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        reviewCount: '125',
        bestRating: '5',
      },
      review: [
        {
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: 'Verified User',
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: '5',
            bestRating: '5',
          },
          reviewBody: 'Helpful information and useful benefits resources.',
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://freebenefitsinsider.com/#website',
      url: 'https://freebenefitsinsider.com/',
      name: 'Free Benefits Insider',
      description: metadata.description,
      publisher: {
        '@id': 'https://freebenefitsinsider.com/#organization',
      },
      inLanguage: 'en-US',
    },
  ],
};

export const viewport = {
  themeColor: '#15324F',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="0d7cvA6eO9duv61YMP5KdJf_IVsjwsMgolQ2nWBNL8Q" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KWPB35HC" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <InPageLinkNavigation />
        {children}
        <SiteUtilities />
      </body>
    </html>
  );
}