import FindGovernmentBenefitsClient from './FindGovernmentBenefitsClient';

export const metadata = {
  title: 'Find Government Benefits & Assistance Programs in the USA | Free Benefits Insider',
  description:
    'Find government benefits and assistance programs in the USA, including SNAP, Medicaid, SSI, housing, food, utility, and financial assistance resources.',
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Government Benefits and Assistance Programs' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/programs/',
  },
};

export default function GovernmentBenefitsPage() {
  return <FindGovernmentBenefitsClient />;
}