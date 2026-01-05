import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, AlertTriangle, Target, Zap } from 'lucide-react';

interface StatCardProps {
  value: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
}

function StatCard({ value, label, description, icon, delay = 0 }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="card-brutal p-6 md:p-8"
    >
      <div className="flex items-start gap-4">
        <div className="p-3 bg-ba-light-gray text-ba-dark-blue shrink-0">
          {icon}
        </div>
        <div>
          <div className="text-3xl md:text-4xl font-bold text-ba-dark-blue mb-2">{value}</div>
          <div className="text-lg font-semibold text-ba-charcoal mb-2">{label}</div>
          <p className="text-ba-medium-gray text-sm">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ImperativeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  return (
    <section 
      id="imperative-section"
      ref={sectionRef}
      className="py-20 md:py-32 bg-ba-light-gray"
    >
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-ba-dark-blue mb-6">
            The AI Transformation Imperative
          </h2>
          <p className="text-lg text-ba-charcoal leading-relaxed">
            Private equity firms that systematically deploy AI across their portfolios are capturing significant competitive advantages. The window for first-mover advantage is narrowing rapidly.
          </p>
        </motion.div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <StatCard
            value="26%"
            label="Move Beyond Proof-of-Concept"
            description="Only a quarter of companies successfully scale AI from pilot to production. AEA's coordinated approach dramatically improves these odds."
            icon={<AlertTriangle className="w-6 h-6" />}
            delay={0.1}
          />
          <StatCard
            value="5-25%"
            label="EBITDA Improvement"
            description="Targeted AI implementations consistently deliver substantial margin improvements through automation, optimization, and enhanced decision-making."
            icon={<TrendingUp className="w-6 h-6" />}
            delay={0.2}
          />
          <StatCard
            value="1-2x"
            label="Higher Exit Multiples"
            description="AI-enabled companies command premium valuations at exit, with buyers paying for proven technology capabilities and future growth potential."
            icon={<Target className="w-6 h-6" />}
            delay={0.3}
          />
        </div>
        
        {/* PE Advantage Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white p-8 md:p-12 border-l-4 border-ba-dark-blue shadow-lg"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-ba-dark-blue text-white shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-ba-dark-blue mb-2">The PE AI Advantage</h3>
              <p className="text-ba-medium-gray">Why portfolio-level AI transformation outperforms company-by-company approaches</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold text-ba-dark-blue mb-2">Scale Leverage</h4>
              <p className="text-ba-charcoal text-sm leading-relaxed">
                Negotiate enterprise agreements across 54 companies. Apollo achieved 65% cost reductions through coordinated procurement.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-ba-dark-blue mb-2">Shared Learning</h4>
              <p className="text-ba-charcoal text-sm leading-relaxed">
                Playbooks, models, and best practices developed at one company accelerate deployment across the entire portfolio.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-ba-dark-blue mb-2">Exit Enhancement</h4>
              <p className="text-ba-charcoal text-sm leading-relaxed">
                Documented AI capabilities and roadmaps become valuation assets, demonstrating growth potential to buyers.
              </p>
            </div>
          </div>
        </motion.div>
        
        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 p-6 bg-white/50 border border-ba-medium-gray/20"
        >
          <p className="text-ba-charcoal italic text-center">
            "Leading PE firms including <strong>Vista Equity</strong>, <strong>Apollo</strong>, and <strong>Blackstone</strong> have established dedicated AI operating capabilities. AEA's portfolio is exceptionally positioned to follow—and potentially leapfrog—these approaches."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
