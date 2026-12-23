import PrivacyPolicyClient from './PrivacyPolicyClient';

export const metadata = {
  title: 'Privacy Policy | Free Benefits Insider',
  description:
    'Learn how Free Benefits Insider handles information, cookies, advertising, interactive tools, and visitor privacy choices.',
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Privacy Policy | Free Benefits Insider' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/privacy-policy/',
  },
};

export default function Page() {
  return <PrivacyPolicyClient />;
}