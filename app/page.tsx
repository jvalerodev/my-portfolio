import PortfolioFolder from '@/components/Folder/PortfolioFolder';

const CURRENT_YEAR = new Date().getFullYear();

export default function HomePage() {
  return <PortfolioFolder currentYear={CURRENT_YEAR} />;
}
