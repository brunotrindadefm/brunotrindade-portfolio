import { PortfolioPage } from '@/components/portfolio-page';
import { getSiteUrl } from '@/lib/site';

export default function HomePage() {
  return <PortfolioPage siteUrl={getSiteUrl()} />;
}
