import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import InvestmentStats from '@/components/InvestmentStats';
import Opportunity from '@/components/Opportunity';
import Location from '@/components/Location';
import MarketFundamentals from '@/components/MarketFundamentals';
import Development from '@/components/Development';
import Sustainability from '@/components/Sustainability';
import PlanningTimeline from '@/components/PlanningTimeline';
import InvestmentHighlights from '@/components/InvestmentHighlights';
import TheTeam from '@/components/TheTeam';
import Downloads from '@/components/Downloads';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <InvestmentStats />
        <Opportunity />
        <Location />
        <MarketFundamentals />
        <Development />
        <Sustainability />
        <PlanningTimeline />
        <InvestmentHighlights />
        <TheTeam />
        <Downloads />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
