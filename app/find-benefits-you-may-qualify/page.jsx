import FindBenefitsYouMayQualifyClient from './FindBenefitsYouMayQualifyClient';

export const metadata = {
  title: 'Benefits Eligibility Checker – Find Programs You May Qualify For | Free Benefits Insider',
  description:
    'Explore government benefits and other assistance worth checking based on your state, household and current benefits. Informational screening only.',
  openGraph: { images: [{ url: '/assets/social-share.jpg', alt: 'Benefits Eligibility Checker' }] },
  twitter: { card: 'summary_large_image', images: ['/assets/social-share.jpg'] },
};

export default function EligibilityCheckerPage() {
  return <FindBenefitsYouMayQualifyClient />;
}