import './blog.css';
import Blog from './Blog';

export const metadata = {
  title: 'Blog & Guides | Free Benefits Insider',
  description: 'Explore benefits guides, practical explainers and resources from Free Benefits Insider.',
  alternates: {
    canonical: 'https://freebenefitsinsider.com/blog/',
  },
  openGraph: {
    images: [{ url: '/assets/blog.jpg', alt: 'Free Benefits Insider blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/blog.jpg'],
  },
};

export default function Page() {
  return <Blog />;
}
