import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cohortStrategies } from '@/lib/portfolioData';

// Cohort color configuration
const cohortColors: Record<string, string> = {
  'Healthcare': '#3B82F6',
  'Industrial': '#8B5CF6',
  'Services': '#EC4899',
  'Consumer': '#F97316',
  'Logistics': '#06B6D4'
};
import { Users, Layers, Zap, Share2 } from 'lucide-react';

interface CohortCardProps {
  cohort: typeof cohortStrategies[0];
  index: number;
}

function CohortCard({ cohort, index }: CohortCardProps) {
  const color = cohortColors[cohort.cohort as keyof typeof cohortColors];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white shadow-lg overflow-hidden group hover:shadow-xl transition-shadow"
      style={{ borderTop: `4px solid ${color}` }}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-ba-dark-blue mb-1">{cohort.cohort}</h3>
            <div className="flex items-center gap-4 text-sm text-ba-medium-gray">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {cohort.companies} companies
              </span>
              <span className="font-semibold text-ba-dark-blue">{cohort.combinedRevenue}</span>
            </div>
          </div>
          <div 
            className="w-12 h-12 flex items-center justify-center"
            style={{ backgroundColor: `${color}20` }}
          >
            <Layers className="w-6 h-6" style={{ color }} />
          </div>
        </div>
        
        {/* Priority Use Cases */}
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-ba-medium-gray uppercase tracking-wider mb-2 flex items-center gap-1">
            <Zap className="w-3 h-3" />
            Priority Use Cases
          </h4>
          <div className="flex flex-wrap gap-2">
            {cohort.priorityUseCases.map((useCase, i) => (
              <span 
                key={i}
                className="text-xs px-2 py-1 bg-ba-light-gray text-ba-charcoal"
              >
                {useCase}
              </span>
            ))}
          </div>
        </div>
        
        {/* Shared Platforms */}
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-ba-medium-gray uppercase tracking-wider mb-2 flex items-center gap-1">
            <Share2 className="w-3 h-3" />
            Shared Platforms
          </h4>
          <div className="flex flex-wrap gap-2">
            {cohort.sharedPlatforms.map((platform, i) => (
              <span 
                key={i}
                className="text-xs px-2 py-1 border border-gray-200 text-ba-charcoal"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>
        
        {/* Scale Leverage */}
        <div className="pt-4 border-t border-gray-100">
          <p className="text-sm text-ba-charcoal">
            <strong className="text-ba-dark-blue">Scale Leverage:</strong> {cohort.scaleLeverage}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function CohortStrategy() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  return (
    <section 
      ref={sectionRef}
      className="py-20 md:py-32 bg-ba-light-gray"
    >
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-ba-dark-blue mb-4">
            Industry Cohort Strategy
          </h2>
          <p className="text-lg text-ba-charcoal max-w-2xl">
            Companies are grouped into industry cohorts to maximize shared learning, platform leverage, and cross-portfolio synergies.
          </p>
        </motion.div>
        
        {/* Cohort Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cohortStrategies.map((cohort, index) => (
            <CohortCard key={cohort.cohort} cohort={cohort} index={index} />
          ))}
        </div>
        
        {/* Cohort Synergy Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 p-8 bg-white border-l-4 border-ba-light-blue shadow-lg"
        >
          <h3 className="text-xl font-bold text-ba-dark-blue mb-4">Cross-Cohort Synergies</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-ba-dark-blue mb-2">Shared AI Infrastructure</h4>
              <p className="text-sm text-ba-charcoal">
                Common data platforms (Databricks, Snowflake) and AI tooling (Azure OpenAI, AWS Bedrock) negotiated at portfolio scale.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-ba-dark-blue mb-2">Reusable Models</h4>
              <p className="text-sm text-ba-charcoal">
                Demand forecasting, churn prediction, and document processing models adapted across cohorts with minimal customization.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-ba-dark-blue mb-2">Talent Leverage</h4>
              <p className="text-sm text-ba-charcoal">
                AI Center of Excellence provides fractional data science and ML engineering support across all portfolio companies.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
