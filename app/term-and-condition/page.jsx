import TermClient from './TermClient';

export const metadata = {
  title: 'Terms and Conditions | Free Benefits Insider',
  description:
    'Read the Terms and Conditions for using Free Benefits Insider. Learn about website usage, informational content, eligibility tools, third-party links, intellectual property, and user responsibilities.',
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Terms and Conditions | Free Benefits Insider' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/term-and-condition/',
  },
};

export default function Page() {
  return <TermClient />;
}