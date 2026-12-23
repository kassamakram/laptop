import FindGovernmentBenefitsClient from './FindGovernmentBenefitsClient';

export const metadata = {
  title: 'Government Benefits by State – Find Assistance Programs in Your State | Free Benefits Insider',
  description:
    'Explore government assistance programs by state, including SNAP, Medicaid, TANF, housing, utility assistance, WIC and more. Find program information and application resources.',
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Government Benefits by State' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
  alternates: {
    canonical: 'https://freebenefitsinsider.com/state/',
  },
};

export default function BenefitsByStatePage() {
  return <FindGovernmentBenefitsClient />;
}