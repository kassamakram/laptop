import DisclaimerClient from './DisclaimerClient';

export const metadata = {
  title: 'Disclaimer | Free Benefits Insider',
  description:
    'Read the Free Benefits Insider disclaimer to understand our independent informational services, eligibility information, third-party links, and website limitations.',
  alternates: {
    canonical: 'https://freebenefitsinsider.com/disclaimer/',
  },
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Disclaimer | Free Benefits Insider' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
};

export default function Page() {
  return <DisclaimerClient />;
}