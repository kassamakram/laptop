import PrivacyPolicyClient from './PrivacyPolicyClient';

export const metadata = {
  title: 'Privacy Policy | Free Benefits Insider',
  description:
    'Learn how Free Benefits Insider handles information, cookies, advertising, interactive tools, and visitor privacy choices.',
  alternates: {
    canonical: 'https://freebenefitsinsider.com/privacy-policy/',
  },
};

export default function Page() {
  return <PrivacyPolicyClient />;
}