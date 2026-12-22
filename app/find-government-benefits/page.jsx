import FindGovernmentBenefitsClient from './FindGovernmentBenefitsClient';

export const metadata = {
  title: 'Find Government Benefits & Assistance Programs in the USA | Free Benefits Insider',
  description:
    'Find government benefits and assistance programs in the USA, including SNAP, Medicaid, SSI, housing, food, utility, and financial assistance resources.',
  alternates: {
    canonical: 'https://freebenefitsinsider.com/find-government-benefits/',
  },
};

export default function GovernmentBenefitsPage() {
  return <FindGovernmentBenefitsClient />;
}