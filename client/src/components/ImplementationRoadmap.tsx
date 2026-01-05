import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { implementationRoadmap } from '@/lib/portfolioData';
import { Calendar, CheckCircle2, Target, ArrowRight } from 'lucide-react';

export default function ImplementationRoadmap() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const phaseColors = [
    { bg: '#003B73', text: 'white' },
    { bg: '#00A3E0', text: 'white' },
    { bg: '#00B34A', text: 'white' },
    { bg: '#F59E0B', text: 'white' },
  ];
  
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
            Implementation Roadmap
          </h2>
          <p className="text-lg text-ba-charcoal max-w-2xl">
            A phased 24-month approach to portfolio-wide AI transformation, from foundation building to full-scale deployment.
          </p>
        </motion.div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gray-200" />
          
          {/* Phase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {implementationRoadmap.map((phase, index) => {
              const color = phaseColors[index];
              
              return (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full items-center justify-center z-10"
                    style={{ backgroundColor: color.bg }}
                  >
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>
                  
                  {/* Card */}
                  <div 
                    className="bg-white shadow-lg h-full mt-8 lg:mt-12"
                    style={{ borderTop: `4px solid ${color.bg}` }}
                  >
                    <div className="p-6">
                      {/* Phase Header */}
                      <div className="mb-4">
                        <span 
                          className="inline-block px-3 py-1 text-xs font-bold mb-2"
                          style={{ backgroundColor: color.bg, color: color.text }}
                        >
                          {phase.phase}
                        </span>
                        <div className="flex items-center gap-2 text-ba-medium-gray">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm font-medium">{phase.timeline}</span>
                        </div>
                      </div>
                      
                      {/* Key Activities */}
                      <div className="mb-4">
                        <h4 className="text-xs font-semibold text-ba-medium-gray uppercase tracking-wider mb-2">
                          Key Activities
                        </h4>
                        <ul className="space-y-1">
                          {phase.keyActivities.map((activity, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-ba-charcoal">
                              <ArrowRight className="w-3 h-3 mt-1 text-ba-light-blue shrink-0" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Deliverables */}
                      <div className="mb-4">
                        <h4 className="text-xs font-semibold text-ba-medium-gray uppercase tracking-wider mb-2">
                          Deliverables
                        </h4>
                        <ul className="space-y-1">
                          {phase.deliverables.map((deliverable, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-ba-charcoal">
                              <CheckCircle2 className="w-3 h-3 mt-1 text-ba-green shrink-0" />
                              {deliverable}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Success Metrics */}
                      <div className="pt-4 border-t border-gray-100">
                        <h4 className="text-xs font-semibold text-ba-medium-gray uppercase tracking-wider mb-2 flex items-center gap-1">
                          <Target className="w-3 h-3" />
                          Success Metrics
                        </h4>
                        <ul className="space-y-1">
                          {phase.successMetrics.map((metric, i) => (
                            <li key={i} className="text-sm font-medium text-ba-dark-blue">
                              {metric}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        
        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-8 bg-ba-dark-blue text-white">
            <h3 className="text-2xl font-bold mb-2">24-Month Transformation</h3>
            <p className="text-white/80 mb-4">From foundation to full-scale AI deployment across 54 companies</p>
            <div className="flex justify-center gap-8">
              <div>
                <div className="text-3xl font-bold">$1B+</div>
                <div className="text-sm text-white/60">Value Creation Target</div>
              </div>
              <div>
                <div className="text-3xl font-bold">80%</div>
                <div className="text-sm text-white/60">Companies with AI in Production</div>
              </div>
              <div>
                <div className="text-3xl font-bold">25%+</div>
                <div className="text-sm text-white/60">Portfolio EBITDA Lift</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
