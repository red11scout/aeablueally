import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useFilter } from '@/contexts/FilterContext';
import { Company } from '@/lib/portfolioData';

// Tier color configuration
const tierColors: Record<1 | 2 | 3, { bg: string; text: string; border: string }> = {
  1: { bg: '#DCFCE7', text: '#166534', border: '#22C55E' },
  2: { bg: '#FEF3C7', text: '#92400E', border: '#F59E0B' },
  3: { bg: '#FEE2E2', text: '#991B1B', border: '#EF4444' }
};
import { ChevronDown, ChevronUp, Building2, TrendingUp, Users, Sparkles } from 'lucide-react';

interface TierCardProps {
  tier: 1 | 2 | 3;
  companies: Company[];
  title: string;
  description: string;
  action: string;
  delay?: number;
}

function TierCard({ tier, companies, title, description, action, delay = 0 }: TierCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = tierColors[tier];
  
  // Calculate aggregate stats
  const totalRevenue = companies.reduce((sum, c) => {
    const rev = c.revenueEst;
    if (rev.includes('B')) {
      const match = rev.match(/[\d.]+/);
      return sum + (match ? parseFloat(match[0]) * 1000 : 0);
    } else if (rev.includes('M')) {
      const match = rev.match(/[\d.]+/);
      return sum + (match ? parseFloat(match[0]) : 0);
    }
    return sum;
  }, 0);
  
  const avgImpact = companies.reduce((sum, c) => sum + c.impactScore, 0) / companies.length;
  const avgFeasibility = companies.reduce((sum, c) => sum + c.feasibilityScore, 0) / companies.length;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="bg-white shadow-lg overflow-hidden"
      style={{ borderLeft: `4px solid ${config.text}` }}
    >
      {/* Header */}
      <div 
        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span 
                className="px-3 py-1 text-sm font-bold"
                style={{ backgroundColor: config.bg, color: config.text }}
              >
                {title}
              </span>
              <span className="text-2xl font-bold text-ba-dark-blue">{companies.length}</span>
              <span className="text-ba-medium-gray">companies</span>
            </div>
            <p className="text-ba-charcoal mb-3">{description}</p>
            <p className="text-sm text-ba-medium-gray italic">{action}</p>
          </div>
          <button className="p-2 hover:bg-gray-100 transition-colors">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-ba-medium-gray" />
            ) : (
              <ChevronDown className="w-5 h-5 text-ba-medium-gray" />
            )}
          </button>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-ba-medium-gray" />
            <div>
              <div className="text-sm font-bold text-ba-dark-blue">${totalRevenue >= 1000 ? `${(totalRevenue / 1000).toFixed(1)}B` : `${totalRevenue}M`}</div>
              <div className="text-xs text-ba-medium-gray">Revenue</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-ba-medium-gray" />
            <div>
              <div className="text-sm font-bold text-ba-dark-blue">{avgImpact.toFixed(1)}</div>
              <div className="text-xs text-ba-medium-gray">Avg Impact</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-ba-medium-gray" />
            <div>
              <div className="text-sm font-bold text-ba-dark-blue">{avgFeasibility.toFixed(1)}</div>
              <div className="text-xs text-ba-medium-gray">Avg Feasibility</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Expanded Company List */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              <div className="bg-ba-light-gray p-4 max-h-96 overflow-y-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-ba-light-gray">
                    <tr className="text-left text-ba-medium-gray uppercase tracking-wider text-xs">
                      <th className="pb-2">Company</th>
                      <th className="pb-2">Industry</th>
                      <th className="pb-2 text-right">Impact</th>
                      <th className="pb-2 text-right">Feasibility</th>
                      <th className="pb-2 text-right">Priority</th>
                      <th className="pb-2">Quadrant</th>
                    </tr>
                  </thead>
                  <tbody className="text-ba-charcoal">
                    {companies
                      .sort((a, b) => b.priorityScore - a.priorityScore)
                      .map((company, index) => (
                        <tr 
                          key={company.id}
                          className={`border-t border-gray-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                        >
                          <td className="py-2 font-medium">{company.company}</td>
                          <td className="py-2 text-ba-medium-gray">{company.industry}</td>
                          <td className="py-2 text-right font-mono">{company.impactScore.toFixed(1)}</td>
                          <td className="py-2 text-right font-mono">{company.feasibilityScore.toFixed(1)}</td>
                          <td className="py-2 text-right font-mono font-bold">{company.priorityScore.toFixed(1)}</td>
                          <td className="py-2">
                            <span className={`text-xs px-2 py-0.5 ${
                              company.quadrant === 'Champion' ? 'bg-green-100 text-green-800' :
                              company.quadrant === 'Quick Win' ? 'bg-blue-100 text-blue-800' :
                              company.quadrant === 'Strategic' ? 'bg-amber-100 text-amber-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {company.quadrant}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function TierBreakdown() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const { filteredCompanies: companies } = useFilter();
  
  const tier1Companies = companies.filter(c => c.tier === 1);
  const tier2Companies = companies.filter(c => c.tier === 2);
  const tier3Companies = companies.filter(c => c.tier === 3);
  
  return (
    <section 
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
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
            Portfolio Tier Analysis
          </h2>
          <p className="text-lg text-ba-charcoal max-w-2xl">
            Companies are segmented into three tiers based on AI impact potential and implementation feasibility. Click each tier to explore the companies within.
          </p>
        </motion.div>
        
        {/* Tier Cards */}
        <div className="space-y-6">
          <TierCard
            tier={1}
            companies={tier1Companies}
            title="Tier 1: Champions"
            description="Highest impact, highest feasibility. These companies have existing AI initiatives, strong data infrastructure, and clear use cases."
            action="Deploy immediately with full resources. Target 3-5 AI use cases per company."
            delay={0.1}
          />
          
          <TierCard
            tier={2}
            companies={tier2Companies}
            title="Tier 2: High Potential"
            description="Strong potential with moderate readiness. May need infrastructure improvements or organizational alignment before full deployment."
            action="Begin discovery workshops. Identify quick wins while building foundation."
            delay={0.2}
          />
          
          <TierCard
            tier={3}
            companies={tier3Companies}
            title="Tier 3: Foundation"
            description="Lower immediate impact or feasibility. Often smaller companies or those requiring significant modernization."
            action="Focus on data infrastructure and digital transformation prerequisites."
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}
