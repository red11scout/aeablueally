import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ImperativeSection from '@/components/ImperativeSection';
import ImpactFeasibilityMatrix from '@/components/ImpactFeasibilityMatrix';
import FinancialCalculator from '@/components/FinancialCalculator';
import TierBreakdown from '@/components/TierBreakdown';
import CohortStrategy from '@/components/CohortStrategy';
import ImplementationRoadmap from '@/components/ImplementationRoadmap';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* AI Imperative Section */}
      <ImperativeSection />
      
      {/* Impact-Feasibility Matrix */}
      <section id="matrix-section">
        <ImpactFeasibilityMatrix />
      </section>
      
      {/* Financial Calculator */}
      <section id="calculator-section">
        <FinancialCalculator />
      </section>
      
      {/* Tier Breakdown */}
      <section id="tiers-section">
        <TierBreakdown />
      </section>
      
      {/* Cohort Strategy */}
      <section id="cohorts-section">
        <CohortStrategy />
      </section>
      
      {/* Implementation Roadmap */}
      <section id="roadmap-section">
        <ImplementationRoadmap />
      </section>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
