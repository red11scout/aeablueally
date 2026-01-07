import { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useCalculationStore } from '@/lib/calculationEngine';
import { useFilter } from '@/contexts/FilterContext';
import { Slider } from '@/components/ui/slider';
import { Calculator, TrendingUp, DollarSign, Clock, ChevronRight, Info, BarChart3 } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LabelList } from 'recharts';

interface AnimatedValueProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

function AnimatedValue({ value, prefix = '', suffix = '', decimals = 0 }: AnimatedValueProps) {
  const [displayValue, setDisplayValue] = useState(value);
  
  useEffect(() => {
    const startValue = displayValue;
    const endValue = value;
    const duration = 300;
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (endValue - startValue) * easeOut;
      
      setDisplayValue(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value]);
  
  const formatted = decimals > 0 
    ? displayValue.toFixed(decimals)
    : Math.round(displayValue).toLocaleString();
  
  return <span>{prefix}{formatted}{suffix}</span>;
}

export default function FinancialCalculator() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const {
    assumptions,
    updateAssumption,
    selectedScenario,
    setScenario
  } = useCalculationStore();
  
  const { filteredCompanies } = useFilter();
  
  // Calculate metrics based on filtered companies
  const calculatedMetrics = useMemo(() => {
    const tier1Companies = filteredCompanies.filter(c => c.tier === 1);
    const tier2Companies = filteredCompanies.filter(c => c.tier === 2);
    const tier3Companies = filteredCompanies.filter(c => c.tier === 3);
    
    // Calculate revenue for each tier
    const calculateRevenue = (companies: typeof filteredCompanies) => {
      return companies.reduce((sum, c) => {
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
    };
    
    const tier1Revenue = calculateRevenue(tier1Companies);
    const tier2Revenue = calculateRevenue(tier2Companies);
    const tier3Revenue = calculateRevenue(tier3Companies);
    
    // AI value potential (% of revenue)
    const tier1AiPotential = tier1Revenue * 0.05; // 5% of revenue
    const tier2AiPotential = tier2Revenue * 0.035; // 3.5% of revenue
    const tier3AiPotential = tier3Revenue * 0.02; // 2% of revenue
    
    // Apply capture rate and EBITDA margin
    const tier1EbitdaImpact = tier1AiPotential * assumptions.captureRate * assumptions.ebitdaMargin;
    const tier2EbitdaImpact = tier2AiPotential * assumptions.captureRate * assumptions.ebitdaMargin;
    const tier3EbitdaImpact = tier3AiPotential * assumptions.captureRate * assumptions.ebitdaMargin;
    const totalEbitdaImpact = tier1EbitdaImpact + tier2EbitdaImpact + tier3EbitdaImpact;
    
    // Exit value calculation
    const baseMultiple = 10;
    const exitValueLow = totalEbitdaImpact * assumptions.holdPeriod * baseMultiple;
    const exitValueHigh = totalEbitdaImpact * assumptions.holdPeriod * baseMultiple * assumptions.exitMultipleLift;
    
    return {
      tier1Count: tier1Companies.length,
      tier2Count: tier2Companies.length,
      tier3Count: tier3Companies.length,
      tier1Revenue: Math.round(tier1Revenue),
      tier2Revenue: Math.round(tier2Revenue),
      tier3Revenue: Math.round(tier3Revenue),
      tier1EbitdaImpact: Math.round(tier1EbitdaImpact),
      tier2EbitdaImpact: Math.round(tier2EbitdaImpact),
      tier3EbitdaImpact: Math.round(tier3EbitdaImpact),
      totalEbitdaImpact: Math.round(totalEbitdaImpact),
      exitValueLow: Math.round(exitValueLow),
      exitValueHigh: Math.round(exitValueHigh)
    };
  }, [filteredCompanies, assumptions]);
  
  const [showDetails, setShowDetails] = useState(false);
  const [lastUpdateTime, setLastUpdateTime] = useState<number | null>(null);
  
  // Track calculation time
  const handleAssumptionChange = (param: 'captureRate' | 'ebitdaMargin' | 'holdPeriod' | 'exitMultipleLift', value: number) => {
    const startTime = performance.now();
    updateAssumption(param, value);
    const endTime = performance.now();
    setLastUpdateTime(endTime - startTime);
  };
  
  // Chart data
  const tierChartData = [
    { name: 'Tier 1', value: calculatedMetrics.tier1EbitdaImpact, fill: '#006400' },
    { name: 'Tier 2', value: calculatedMetrics.tier2EbitdaImpact, fill: '#9C5700' },
    { name: 'Tier 3', value: calculatedMetrics.tier3EbitdaImpact, fill: '#8B0000' },
  ];
  
  const scenarios = [
    { name: 'Conservative', description: '10% capture, 15% margin' },
    { name: 'Base Case', description: '15% capture, 20% margin' },
    { name: 'Aggressive', description: '25% capture, 25% margin' },
  ] as const;
  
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
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-ba-dark-blue mb-4">
                Financial Impact Calculator
              </h2>
              <p className="text-lg text-ba-charcoal max-w-2xl">
                Model different scenarios by adjusting assumptions. All calculations update instantly with real-time recalculation.
              </p>
            </div>
            
            {/* Calculation Performance */}
            {lastUpdateTime !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 px-3 py-2 bg-ba-green/10 text-ba-green text-sm font-medium"
              >
                <Clock className="w-4 h-4" />
                Calculated in {lastUpdateTime.toFixed(1)}ms
              </motion.div>
            )}
          </div>
        </motion.div>
        
        {/* Scenario Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2">
            {scenarios.map((scenario) => (
              <button
                key={scenario.name}
                onClick={() => setScenario(scenario.name)}
                className={`px-6 py-3 font-medium transition-all duration-200 ${
                  selectedScenario === scenario.name
                    ? 'bg-ba-dark-blue text-white'
                    : 'bg-white text-ba-charcoal hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <span className="block">{scenario.name}</span>
                <span className={`text-xs ${selectedScenario === scenario.name ? 'text-white/70' : 'text-ba-medium-gray'}`}>
                  {scenario.description}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
        
        {/* Main Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Assumptions Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 bg-white p-6 border-l-4 border-ba-dark-blue shadow-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-ba-dark-blue text-white">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-ba-dark-blue">Assumptions</h3>
            </div>
            
            <div className="space-y-6">
              {/* Capture Rate */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-ba-charcoal">AI Value Capture Rate</label>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-3.5 h-3.5 text-ba-medium-gray" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p className="text-sm">Percentage of total addressable AI value that can be captured through implementation.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <span className="text-lg font-bold text-ba-dark-blue">{(assumptions.captureRate * 100).toFixed(0)}%</span>
                </div>
                <Slider
                  value={[assumptions.captureRate * 100]}
                  onValueChange={(values) => handleAssumptionChange('captureRate', values[0] / 100)}
                  min={5}
                  max={40}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-ba-medium-gray mt-1">
                  <span>5%</span>
                  <span>40%</span>
                </div>
              </div>
              
              {/* EBITDA Margin */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-ba-charcoal">EBITDA Flow-Through</label>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-3.5 h-3.5 text-ba-medium-gray" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p className="text-sm">Percentage of AI-driven savings that flow through to EBITDA after implementation costs.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <span className="text-lg font-bold text-ba-dark-blue">{(assumptions.ebitdaMargin * 100).toFixed(0)}%</span>
                </div>
                <Slider
                  value={[assumptions.ebitdaMargin * 100]}
                  onValueChange={(values) => handleAssumptionChange('ebitdaMargin', values[0] / 100)}
                  min={10}
                  max={35}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-ba-medium-gray mt-1">
                  <span>10%</span>
                  <span>35%</span>
                </div>
              </div>
              
              {/* Hold Period */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-ba-charcoal">Hold Period</label>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-3.5 h-3.5 text-ba-medium-gray" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p className="text-sm">Expected investment holding period in years.</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <span className="text-lg font-bold text-ba-dark-blue">{assumptions.holdPeriod} years</span>
                </div>
                <Slider
                  value={[assumptions.holdPeriod]}
                  onValueChange={(values) => handleAssumptionChange('holdPeriod', values[0])}
                  min={3}
                  max={7}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-ba-medium-gray mt-1">
                  <span>3 years</span>
                  <span>7 years</span>
                </div>
              </div>
              
              {/* Exit Multiple Lift */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-ba-charcoal">Exit Multiple Lift</label>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-3.5 h-3.5 text-ba-medium-gray" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p className="text-sm">Expected premium on exit multiple due to AI capabilities (1.0x = no premium).</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <span className="text-lg font-bold text-ba-dark-blue">{assumptions.exitMultipleLift.toFixed(2)}x</span>
                </div>
                <Slider
                  value={[assumptions.exitMultipleLift * 100]}
                  onValueChange={(values) => handleAssumptionChange('exitMultipleLift', values[0] / 100)}
                  min={100}
                  max={200}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-ba-medium-gray mt-1">
                  <span>1.0x</span>
                  <span>2.0x</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Results Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 border-l-4 border-ba-green shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-ba-green" />
                  <span className="text-sm font-medium text-ba-medium-gray uppercase tracking-wider">Annual EBITDA Impact</span>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-ba-dark-blue">
                  <AnimatedValue value={calculatedMetrics.totalEbitdaImpact} prefix="$" suffix="M" />
                </div>
                <p className="text-sm text-ba-medium-gray mt-2">Combined across all tiers</p>
              </div>
              
              <div className="bg-white p-6 border-l-4 border-ba-light-blue shadow-lg overflow-hidden">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-ba-light-blue" />
                  <span className="text-sm font-medium text-ba-medium-gray uppercase tracking-wider">Exit Value Range</span>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-ba-dark-blue whitespace-nowrap">
                  <AnimatedValue value={calculatedMetrics.exitValueLow} prefix="$" suffix="M" />
                  <span className="text-base text-ba-medium-gray mx-1">-</span>
                  <AnimatedValue value={calculatedMetrics.exitValueHigh} prefix="$" suffix="M" />
                </div>
                <p className="text-sm text-ba-medium-gray mt-2">Over {assumptions.holdPeriod}-year hold period</p>
              </div>
              
              <div className="bg-white p-6 border-l-4 border-ba-dark-blue shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-5 h-5 text-ba-dark-blue" />
                  <span className="text-sm font-medium text-ba-medium-gray uppercase tracking-wider">Portfolio Coverage</span>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-ba-dark-blue">
                  <AnimatedValue value={calculatedMetrics.tier1Count + calculatedMetrics.tier2Count} suffix=" cos" />
                </div>
                <p className="text-sm text-ba-medium-gray mt-2">Tier 1 + Tier 2 companies</p>
              </div>
            </div>
            
            {/* Tier Breakdown Chart */}
            <div className="bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-lg font-bold text-ba-dark-blue">EBITDA Impact by Tier</h4>
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex items-center gap-1 text-sm text-ba-light-blue hover:underline"
                >
                  {showDetails ? 'Hide' : 'Show'} details
                  <ChevronRight className={`w-4 h-4 transition-transform ${showDetails ? 'rotate-90' : ''}`} />
                </button>
              </div>
              
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tierChartData} layout="vertical" margin={{ left: 20, right: 60 }}>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={60} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {tierChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                      <LabelList 
                        dataKey="value" 
                        position="right" 
                        formatter={(value: number) => `$${value.toLocaleString()}M`}
                        className="text-sm font-medium fill-ba-charcoal"
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              {/* Detailed Breakdown */}
              <AnimatePresence>
                {showDetails && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 mt-6 border-t border-gray-100">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-ba-medium-gray uppercase tracking-wider">
                            <th className="pb-3">Tier</th>
                            <th className="pb-3 text-right">Companies</th>
                            <th className="pb-3 text-right">Revenue Base</th>
                            <th className="pb-3 text-right">Capture Factor</th>
                            <th className="pb-3 text-right">EBITDA Impact</th>
                          </tr>
                        </thead>
                        <tbody className="text-ba-charcoal">
                          <tr className="border-t border-gray-50">
                            <td className="py-3 font-medium">
                              <span className="tier-1-badge">Tier 1</span>
                            </td>
                            <td className="py-3 text-right">{calculatedMetrics.tier1Count}</td>
                            <td className="py-3 text-right">${calculatedMetrics.tier1Revenue.toLocaleString()}M</td>
                            <td className="py-3 text-right">100%</td>
                            <td className="py-3 text-right font-bold">${calculatedMetrics.tier1EbitdaImpact.toLocaleString()}M</td>
                          </tr>
                          <tr className="border-t border-gray-50">
                            <td className="py-3 font-medium">
                              <span className="tier-2-badge">Tier 2</span>
                            </td>
                            <td className="py-3 text-right">{calculatedMetrics.tier2Count}</td>
                            <td className="py-3 text-right">${calculatedMetrics.tier2Revenue.toLocaleString()}M</td>
                            <td className="py-3 text-right">70%</td>
                            <td className="py-3 text-right font-bold">${calculatedMetrics.tier2EbitdaImpact.toLocaleString()}M</td>
                          </tr>
                          <tr className="border-t border-gray-50">
                            <td className="py-3 font-medium">
                              <span className="tier-3-badge">Tier 3</span>
                            </td>
                            <td className="py-3 text-right">{calculatedMetrics.tier3Count}</td>
                            <td className="py-3 text-right">${calculatedMetrics.tier3Revenue.toLocaleString()}M</td>
                            <td className="py-3 text-right">40%</td>
                            <td className="py-3 text-right font-bold">${calculatedMetrics.tier3EbitdaImpact.toLocaleString()}M</td>
                          </tr>
                          <tr className="border-t-2 border-ba-dark-blue bg-ba-light-gray">
                            <td className="py-3 font-bold text-ba-dark-blue">Total</td>
                            <td className="py-3 text-right font-bold">{calculatedMetrics.tier1Count + calculatedMetrics.tier2Count + calculatedMetrics.tier3Count}</td>
                            <td className="py-3 text-right font-bold">${(calculatedMetrics.tier1Revenue + calculatedMetrics.tier2Revenue + calculatedMetrics.tier3Revenue).toLocaleString()}M</td>
                            <td className="py-3 text-right">—</td>
                            <td className="py-3 text-right font-bold text-ba-dark-blue">${calculatedMetrics.totalEbitdaImpact.toLocaleString()}M</td>
                          </tr>
                        </tbody>
                      </table>
                      
                      <div className="mt-4 p-4 bg-ba-light-gray text-sm text-ba-charcoal">
                        <strong>Calculation Formula:</strong> Revenue Base × Capture Rate ({(assumptions.captureRate * 100).toFixed(0)}%) × EBITDA Margin ({(assumptions.ebitdaMargin * 100).toFixed(0)}%) × Tier Factor
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
