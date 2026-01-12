import { useRef, useState, useCallback, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useCalculationStore } from '@/lib/calculationEngine';
import { useFilter } from '@/contexts/FilterContext';
import { Company } from '@/lib/portfolioData';

// Tier color configuration
const tierColors: Record<1 | 2 | 3, { bg: string; text: string; label: string }> = {
  1: { bg: '#DCFCE7', text: '#22C55E', label: 'Tier 1: Champions' },
  2: { bg: '#FEF3C7', text: '#F59E0B', label: 'Tier 2: High Potential' },
  3: { bg: '#FEE2E2', text: '#EF4444', label: 'Tier 3: Foundation' }
};

// Cohort color configuration
const cohortColors: Record<string, string> = {
  'Healthcare': '#3B82F6',
  'Industrial': '#8B5CF6',
  'Services': '#EC4899',
  'Consumer': '#F97316',
  'Logistics': '#06B6D4'
};
import { X, Filter, Palette, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface CompanyTooltipProps {
  company: Company;
  onClose: () => void;
  onUpdateScore: (field: 'impactScore' | 'feasibilityScore', value: number) => void;
}

function CompanyTooltip({ company, onClose, onUpdateScore }: CompanyTooltipProps) {
  const tierConfig = tierColors[company.tier];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      transition={{ duration: 0.2 }}
      className="absolute z-50 bg-white shadow-2xl border border-gray-200 p-4 w-80"
      style={{ 
        left: '50%', 
        transform: 'translateX(-50%)',
        top: 'calc(100% + 10px)'
      }}
    >
      <button
        onClick={onClose}
        className="absolute top-2 right-2 p-1 hover:bg-gray-100 transition-colors"
      >
        <X className="w-4 h-4 text-gray-500" />
      </button>
      
      <div className="mb-4">
        <h4 className="font-bold text-ba-dark-blue text-lg">{company.company}</h4>
        <div className="flex items-center gap-2 mt-1">
          <span 
            className="px-2 py-0.5 text-xs font-semibold"
            style={{ backgroundColor: tierConfig.bg, color: tierConfig.text }}
          >
            {tierConfig.label}
          </span>
          <span className="text-xs text-ba-medium-gray">{company.industry}</span>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-ba-charcoal">Impact Score</label>
            <span className="text-sm font-bold text-ba-dark-blue">{company.impactScore.toFixed(1)}</span>
          </div>
          <Slider
            value={[company.impactScore]}
            onValueChange={(values) => onUpdateScore('impactScore', values[0])}
            min={1}
            max={10}
            step={0.5}
            className="w-full"
          />
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-ba-charcoal">Feasibility Score</label>
            <span className="text-sm font-bold text-ba-dark-blue">{company.feasibilityScore.toFixed(1)}</span>
          </div>
          <Slider
            value={[company.feasibilityScore]}
            onValueChange={(values) => onUpdateScore('feasibilityScore', values[0])}
            min={1}
            max={10}
            step={0.5}
            className="w-full"
          />
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-ba-medium-gray">Priority Score</span>
            <p className="font-bold text-ba-dark-blue">{company.priorityScore.toFixed(1)}</p>
          </div>
          <div>
            <span className="text-ba-medium-gray">Quadrant</span>
            <p className="font-bold text-ba-dark-blue">{company.quadrant}</p>
          </div>
          <div>
            <span className="text-ba-medium-gray">Revenue</span>
            <p className="font-bold text-ba-dark-blue">{company.revenueEst}</p>
          </div>
          <div>
            <span className="text-ba-medium-gray">Cohort</span>
            <p className="font-bold text-ba-dark-blue">{company.cohort}</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-ba-medium-gray">
          <strong>AI Signal:</strong> {company.aiReadinessSignal}
        </p>
      </div>
    </motion.div>
  );
}

export default function ImpactFeasibilityMatrix() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const { 
    colorBy, 
    setColorBy, 
    filters, 
    setFilter, 
    updateCompanyScore
  } = useCalculationStore();
  
  const { filteredCompanies, allCompanies } = useFilter();
  
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [hoveredCompany, setHoveredCompany] = useState<Company | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  
  // Calculate metrics for the filtered companies
  const calculatedMetrics = useMemo(() => {
    const tier1 = filteredCompanies.filter(c => c.tier === 1);
    const champions = filteredCompanies.filter(c => c.quadrant === 'Champion');
    return {
      championCount: champions.length,
      totalCompanies: filteredCompanies.length
    };
  }, [filteredCompanies]);
  
  // Matrix dimensions
  const matrixWidth = 600;
  const matrixHeight = 500;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const plotWidth = matrixWidth - padding.left - padding.right;
  const plotHeight = matrixHeight - padding.top - padding.bottom;
  
  // Scale functions
  const xScale = useCallback((value: number) => {
    return padding.left + ((value - 1) / 9) * plotWidth;
  }, [plotWidth, padding.left]);
  
  const yScale = useCallback((value: number) => {
    return padding.top + plotHeight - ((value - 1) / 9) * plotHeight;
  }, [plotHeight, padding.top]);
  
  // Get color for company
  const getCompanyColor = useCallback((company: Company) => {
    if (colorBy === 'tier') {
      return tierColors[company.tier].text;
    } else {
      return cohortColors[company.cohort];
    }
  }, [colorBy]);
  
  // Get unique values for filters
  const uniqueCohorts: string[] = Array.from(new Set(allCompanies.map(c => c.cohort)));
  const uniqueInvestmentGroups: string[] = Array.from(new Set(allCompanies.map(c => c.investmentGroup)));
  const uniqueIndustries: string[] = Array.from(new Set(allCompanies.map(c => c.industry)));
  
  const handleCompanyClick = (company: Company) => {
    setSelectedCompany(selectedCompany?.id === company.id ? null : company);
  };
  
  const handleScoreUpdate = (field: 'impactScore' | 'feasibilityScore', value: number) => {
    if (selectedCompany) {
      updateCompanyScore(selectedCompany.id, field, value);
    }
  };
  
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
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-ba-dark-blue mb-4">
                Impact-Feasibility Matrix
              </h2>
              <p className="text-lg text-ba-charcoal max-w-2xl">
                Interactive visualization of all 54 portfolio companies. Click any company to adjust scores and watch tier assignments recalculate in real-time.
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="flex gap-4">
              <div className="text-center px-4 py-2 bg-ba-light-gray">
                <div className="text-2xl font-bold text-ba-dark-blue">{calculatedMetrics.championCount}</div>
                <div className="text-xs text-ba-medium-gray uppercase tracking-wider">Champions</div>
              </div>
              <div className="text-center px-4 py-2 bg-ba-light-gray">
                <div className="text-2xl font-bold text-ba-dark-blue">{filteredCompanies.length}</div>
                <div className="text-xs text-ba-medium-gray uppercase tracking-wider">Showing</div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 p-4 bg-ba-light-gray border border-gray-200"
        >
          <div className="flex flex-wrap items-center gap-4">
            {/* Color By Toggle */}
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-ba-medium-gray" />
              <span className="text-sm font-medium text-ba-charcoal">Color by:</span>
              <div className="flex">
                <button
                  onClick={() => setColorBy('tier')}
                  className={`px-3 py-1 text-sm font-medium transition-colors ${
                    colorBy === 'tier' 
                      ? 'bg-ba-dark-blue text-white' 
                      : 'bg-white text-ba-charcoal hover:bg-gray-100'
                  }`}
                >
                  Tier
                </button>
                <button
                  onClick={() => setColorBy('cohort')}
                  className={`px-3 py-1 text-sm font-medium transition-colors ${
                    colorBy === 'cohort' 
                      ? 'bg-ba-dark-blue text-white' 
                      : 'bg-white text-ba-charcoal hover:bg-gray-100'
                  }`}
                >
                  Cohort
                </button>
              </div>
            </div>
            
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-3 py-1 bg-white text-ba-charcoal hover:bg-gray-100 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filters</span>
              {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            
            {/* Clear Filters */}
            {(filters.tier !== null || filters.cohort !== null || filters.investmentGroup !== null || filters.industry !== null) && (
              <button
                onClick={() => {
                  setFilter('tier', null);
                  setFilter('cohort', null);
                  setFilter('investmentGroup', null);
                  setFilter('industry', null);
                }}
                className="text-sm text-ba-light-blue hover:underline"
              >
                Clear all filters
              </button>
            )}
            
            {/* Help */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-1 hover:bg-white transition-colors ml-auto">
                  <Info className="w-4 h-4 text-ba-medium-gray" />
                </button>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p className="text-sm">
                  Click any company dot to view details and adjust Impact/Feasibility scores. 
                  Changes recalculate instantly using HyperFormula.
                </p>
              </TooltipContent>
            </Tooltip>
          </div>
          
          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 mt-4 border-t border-gray-200">
                  <div>
                    <label className="text-xs font-medium text-ba-medium-gray uppercase tracking-wider mb-1 block">Tier</label>
                    <Select
                      value={filters.tier?.toString() || 'all'}
                      onValueChange={(value) => setFilter('tier', value === 'all' ? null : parseInt(value))}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Tiers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Tiers</SelectItem>
                        <SelectItem value="1">Tier 1: Champions</SelectItem>
                        <SelectItem value="2">Tier 2: High Potential</SelectItem>
                        <SelectItem value="3">Tier 3: Foundation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-xs font-medium text-ba-medium-gray uppercase tracking-wider mb-1 block">Cohort</label>
                    <Select
                      value={filters.cohort || 'all'}
                      onValueChange={(value) => setFilter('cohort', value === 'all' ? null : value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Cohorts" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Cohorts</SelectItem>
                        {uniqueCohorts.map(cohort => (
                          <SelectItem key={cohort} value={cohort}>{cohort}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-xs font-medium text-ba-medium-gray uppercase tracking-wider mb-1 block">Investment Group</label>
                    <Select
                      value={filters.investmentGroup || 'all'}
                      onValueChange={(value) => setFilter('investmentGroup', value === 'all' ? null : value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Groups" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Groups</SelectItem>
                        {uniqueInvestmentGroups.map(group => (
                          <SelectItem key={group} value={group}>{group}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-xs font-medium text-ba-medium-gray uppercase tracking-wider mb-1 block">Industry</label>
                    <Select
                      value={filters.industry || 'all'}
                      onValueChange={(value) => setFilter('industry', value === 'all' ? null : value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Industries" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Industries</SelectItem>
                        {uniqueIndustries.map(industry => (
                          <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        
        {/* Matrix Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center w-full"
        >
          <div className="relative w-full max-w-2xl mx-auto">
            <svg 
              width="100%"
              height="auto"
              className="bg-white border border-gray-200 w-full"
              style={{ aspectRatio: `${matrixWidth}/${matrixHeight}` }}
              viewBox={`0 0 ${matrixWidth} ${matrixHeight}`}
            >
              {/* Quadrant backgrounds based on scoring methodology:
                  Champions: Impact ≥8, Feasibility ≥8
                  Quick Wins: Impact 6-8, Feasibility ≥7.5 (but not Champion)
                  Strategic: Impact ≥7, Feasibility 6-7.5 (high impact, lower feasibility)
                  Foundation: Impact <7 OR Feasibility <6
              */}
              {/* Champion (top-right): Impact ≥8, Feasibility ≥8 */}
              <rect
                x={xScale(8)}
                y={padding.top}
                width={padding.left + plotWidth - xScale(8)}
                height={yScale(8) - padding.top}
                fill="#C6EFCE"
                fillOpacity={0.4}
              />
              {/* Quick Win (right side, below champion): Feasibility ≥7.5, Impact <8 */}
              <rect
                x={xScale(7.5)}
                y={yScale(8)}
                width={padding.left + plotWidth - xScale(7.5)}
                height={yScale(6) - yScale(8)}
                fill="#00A3E0"
                fillOpacity={0.2}
              />
              {/* Strategic (left of champion, high impact): Impact ≥7, Feasibility <8 */}
              <rect
                x={xScale(6)}
                y={padding.top}
                width={xScale(8) - xScale(6)}
                height={yScale(7) - padding.top}
                fill="#FFEB9C"
                fillOpacity={0.3}
              />
              {/* Foundation (bottom-left): Impact <7 OR Feasibility <6 */}
              <rect
                x={padding.left}
                y={yScale(7)}
                width={xScale(6) - padding.left}
                height={padding.top + plotHeight - yScale(7)}
                fill="#FFC7CE"
                fillOpacity={0.3}
              />
              {/* Additional Foundation area - low feasibility */}
              <rect
                x={padding.left}
                y={padding.top}
                width={xScale(6) - padding.left}
                height={yScale(7) - padding.top}
                fill="#FFC7CE"
                fillOpacity={0.2}
              />
              
              {/* Grid lines */}
              {[2, 4, 6, 8, 10].map(value => (
                <g key={`grid-${value}`}>
                  <line
                    x1={xScale(value)}
                    y1={padding.top}
                    x2={xScale(value)}
                    y2={padding.top + plotHeight}
                    stroke="#E5E5E5"
                    strokeDasharray="4,4"
                  />
                  <line
                    x1={padding.left}
                    y1={yScale(value)}
                    x2={padding.left + plotWidth}
                    y2={yScale(value)}
                    stroke="#E5E5E5"
                    strokeDasharray="4,4"
                  />
                </g>
              ))}
              
              {/* Threshold lines for quadrant boundaries */}
              {/* Vertical line at Feasibility = 8 (Champion boundary) */}
              <line
                x1={xScale(8)}
                y1={padding.top}
                x2={xScale(8)}
                y2={padding.top + plotHeight}
                stroke="#003B73"
                strokeWidth={2}
                strokeDasharray="8,4"
                opacity={0.4}
              />
              {/* Horizontal line at Impact = 8 (Champion boundary) */}
              <line
                x1={padding.left}
                y1={yScale(8)}
                x2={padding.left + plotWidth}
                y2={yScale(8)}
                stroke="#003B73"
                strokeWidth={2}
                strokeDasharray="8,4"
                opacity={0.4}
              />
              {/* Vertical line at Feasibility = 7.5 (Quick Win boundary) */}
              <line
                x1={xScale(7.5)}
                y1={yScale(8)}
                x2={xScale(7.5)}
                y2={padding.top + plotHeight}
                stroke="#00A3E0"
                strokeWidth={1}
                strokeDasharray="4,4"
                opacity={0.5}
              />
              {/* Horizontal line at Impact = 7 (Strategic/Foundation boundary) */}
              <line
                x1={padding.left}
                y1={yScale(7)}
                x2={xScale(8)}
                y2={yScale(7)}
                stroke="#9C5700"
                strokeWidth={1}
                strokeDasharray="4,4"
                opacity={0.5}
              />
              
              {/* Axis labels */}
              <text
                x={matrixWidth / 2}
                y={matrixHeight - 10}
                textAnchor="middle"
                className="text-sm font-medium fill-ba-charcoal"
              >
                Feasibility Score →
              </text>
              <text
                x={15}
                y={matrixHeight / 2}
                textAnchor="middle"
                transform={`rotate(-90, 15, ${matrixHeight / 2})`}
                className="text-sm font-medium fill-ba-charcoal"
              >
                Impact Score →
              </text>
              
              {/* Axis ticks */}
              {[2, 4, 6, 8, 10].map(value => (
                <g key={`tick-${value}`}>
                  <text
                    x={xScale(value)}
                    y={padding.top + plotHeight + 20}
                    textAnchor="middle"
                    className="text-xs fill-ba-medium-gray"
                  >
                    {value}
                  </text>
                  <text
                    x={padding.left - 10}
                    y={yScale(value) + 4}
                    textAnchor="end"
                    className="text-xs fill-ba-medium-gray"
                  >
                    {value}
                  </text>
                </g>
              ))}
              
              {/* Quadrant labels - positioned based on actual quadrant boundaries */}
              {/* Champions: Impact ≥8, Feasibility ≥8 (top-right corner) */}
              <text x={xScale(8) + 10} y={padding.top + 20} textAnchor="start" className="text-xs font-bold fill-[#006400] uppercase tracking-wider">Champions</text>
              {/* Quick Wins: Feasibility ≥7.5, Impact 6-8 (right side, middle-bottom) */}
              <text x={xScale(7.5) + 10} y={yScale(7)} textAnchor="start" className="text-xs font-bold fill-[#0077A3] uppercase tracking-wider">Quick Wins</text>
              {/* Strategic: Impact ≥7, Feasibility 6-8 (center-top area) */}
              <text x={xScale(7)} y={padding.top + 20} textAnchor="middle" className="text-xs font-bold fill-[#9C5700] uppercase tracking-wider">Strategic</text>
              {/* Foundation: Impact <7 OR Feasibility <6 (bottom-left area) */}
              <text x={padding.left + 20} y={padding.top + plotHeight - 15} textAnchor="start" className="text-xs font-bold fill-[#8B0000] uppercase tracking-wider">Foundation</text>
              
              {/* Company dots */}
              {filteredCompanies.map((company, index) => {
                const isSelected = selectedCompany?.id === company.id;
                const isHovered = hoveredCompany?.id === company.id;
                const baseRadius = 7;
                const radius = isSelected ? 10 : isHovered ? 9 : baseRadius;
                const strokeWidth = isSelected ? 3 : isHovered ? 2.5 : 2;
                
                return (
                  <motion.g
                    key={company.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.02 }}
                  >
                    <circle
                      cx={xScale(company.feasibilityScore)}
                      cy={yScale(company.impactScore)}
                      r={radius}
                      fill={getCompanyColor(company)}
                      stroke={isSelected ? '#003B73' : 'white'}
                      strokeWidth={strokeWidth}
                      className="matrix-dot cursor-pointer"
                      style={{ transition: 'r 150ms ease-out, stroke-width 150ms ease-out' }}
                      onClick={() => handleCompanyClick(company)}
                      onMouseEnter={() => setHoveredCompany(company)}
                      onMouseLeave={() => setHoveredCompany(null)}
                    />
                  </motion.g>
                );
              })}
            </svg>
            
            {/* Company Tooltip */}
            <AnimatePresence>
              {selectedCompany && (
                <div 
                  className="absolute"
                  style={{
                    left: xScale(selectedCompany.feasibilityScore),
                    top: yScale(selectedCompany.impactScore),
                  }}
                >
                  <CompanyTooltip
                    company={selectedCompany}
                    onClose={() => setSelectedCompany(null)}
                    onUpdateScore={handleScoreUpdate}
                  />
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        
        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap justify-center gap-6"
        >
          {colorBy === 'tier' ? (
            <>
              {Object.entries(tierColors).map(([tier, config]) => (
                <div key={tier} className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: config.text }}
                  />
                  <span className="text-sm text-ba-charcoal">{config.label}</span>
                </div>
              ))}
            </>
          ) : (
            <>
              {Object.entries(cohortColors).map(([cohort, color]) => (
                <div key={cohort} className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-sm text-ba-charcoal">{cohort}</span>
                </div>
              ))}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
