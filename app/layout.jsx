import './globals.css';
import InPageLinkNavigation from '../components/InPageLinkNavigation';
import SiteUtilities from '../components/SiteUtilities';

export const metadata = {
  title: 'Free Benefits Insider — Find Benefits & Assistance',
  description: 'Free Benefits Insider: independent information to explore benefit programs, resources by state, and helpful guides.',
  icons: {
    icon: '/assets/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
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