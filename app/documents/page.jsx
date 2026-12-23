import DocumentsClient from './DocumentsClient';

export const metadata = {
  title: 'Documents Checklist for Free Government iPad & Tablet Application',
  description:
    'Complete checklist of required documents for free government iPad and tablet programs. Interactive tick-list with print and PDF download support.',
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Documents Checklist' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/documents/',
  },
};

export default function DocumentsPage() {
  return <DocumentsClient />;
}
