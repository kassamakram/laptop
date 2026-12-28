import HowToApplyClient from './HowToApplyClient';

export const metadata = {
  title: 'How to Apply for Government Benefits in the USA | Free Benefits Insider',
  description:
    'Learn how to apply for SNAP, Medicaid, housing, financial assistance and more. Explore application steps, documents and official resources by state.',
  alternates: {
    canonical: 'https://freebenefitsinsider.com/how-to-apply/',
  },
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'How to Apply for Government Benefits' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
};

export default function ApplyForBenefitsPage() {
  return <HowToApplyClient />;
}