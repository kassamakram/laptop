import TermClient from './TermClient';

export const metadata = {
  title: 'Terms and Conditions | Free Benefits Insider',
  description:
    'Read the Terms and Conditions for using Free Benefits Insider. Learn about website usage, informational content, eligibility tools, third-party links, intellectual property, and user responsibilities.',
  alternates: {
    canonical: 'https://freebenefitsinsider.com/terms-and-conditions/',
  },
};

export default function Page() {
  return <TermClient />;
}