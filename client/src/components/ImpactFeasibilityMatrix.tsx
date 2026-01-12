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
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-ba-medium-gray">
          <strong>Revenue:</strong> {company.revenueEst} | <strong>Employees:</strong> {company.employeesEst}
        </p>
        <p className="text-xs text-ba-medium-gray mt-1">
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
  
  // Axis range: 4-10 with threshold at 7 (center) for equal quadrants
  const axisMin = 4;
  const axisMax = 10;
  const axisRange = axisMax - axisMin; // 6
  const threshold = 7; // Center of 4-10 range
  
  // Scale functions - map score values to pixel positions
  const xScale = useCallback((value: number) => {
    // Clamp values to axis range
    const clampedValue = Math.max(axisMin, Math.min(axisMax, value));
    return padding.left + ((clampedValue - axisMin) / axisRange) * plotWidth;
  }, [plotWidth, padding.left, axisMin, axisRange]);
  
  const yScale = useCallback((value: number) => {
    // Clamp values to axis range
    const clampedValue = Math.max(axisMin, Math.min(axisMax, value));
    return padding.top + plotHeight - ((clampedValue - axisMin) / axisRange) * plotHeight;
  }, [plotHeight, padding.top, axisMin, axisRange]);
  
  // Get unique values for filters from ALL companies (not just filtered)
  const uniqueTiers = useMemo(() => Array.from(new Set(allCompanies.map(c => c.tier))).sort(), [allCompanies]);
  const uniqueCohorts = useMemo(() => Array.from(new Set(allCompanies.map(c => c.cohort))).sort(), [allCompanies]);
  const uniqueInvestmentGroups = useMemo(() => Array.from(new Set(allCompanies.map(c => c.investmentGroup))).sort(), [allCompanies]);
  const uniqueIndustries = useMemo(() => Array.from(new Set(allCompanies.map(c => c.industry))).sort(), [allCompanies]);
  
  const getCompanyColor = useCallback((company: Company) => {
    if (colorBy === 'tier') {
      return tierColors[company.tier].text;
    } else {
      return cohortColors[company.cohort] || '#6B7280';
    }
  }, [colorBy]);
  
  const handleCompanyClick = useCallback((company: Company) => {
    setSelectedCompany(prev => prev?.id === company.id ? null : company);
  }, []);
  
  const handleScoreUpdate = useCallback((field: 'impactScore' | 'feasibilityScore', value: number) => {
    if (selectedCompany) {
      updateCompanyScore(selectedCompany.id, field, value);
    }
  }, [selectedCompany, updateCompanyScore]);
  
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
              {/* Four equal quadrant backgrounds with threshold at 7 (center of 4-10 range) */}
              {/* Strategic (top-left): High Impact, Lower Feasibility */}
              <rect
                x={padding.left}
                y={padding.top}
                width={plotWidth / 2}
                height={plotHeight / 2}
                fill="#FFEB9C"
                fillOpacity={0.4}
              />
              {/* Champions (top-right): High Impact, High Feasibility */}
              <rect
                x={padding.left + plotWidth / 2}
                y={padding.top}
                width={plotWidth / 2}
                height={plotHeight / 2}
                fill="#C6EFCE"
                fillOpacity={0.5}
              />
              {/* Foundation (bottom-left): Lower Impact, Lower Feasibility */}
              <rect
                x={padding.left}
                y={padding.top + plotHeight / 2}
                width={plotWidth / 2}
                height={plotHeight / 2}
                fill="#FFC7CE"
                fillOpacity={0.4}
              />
              {/* Quick Wins (bottom-right): Lower Impact, High Feasibility */}
              <rect
                x={padding.left + plotWidth / 2}
                y={padding.top + plotHeight / 2}
                width={plotWidth / 2}
                height={plotHeight / 2}
                fill="#00A3E0"
                fillOpacity={0.2}
              />
              
              {/* Grid lines */}
              {[4, 5, 6, 7, 8, 9, 10].map(value => (
                <g key={`grid-${value}`}>
                  <line
                    x1={xScale(value)}
                    y1={padding.top}
                    x2={xScale(value)}
                    y2={padding.top + plotHeight}
                    stroke={value === threshold ? "#003B73" : "#E5E5E5"}
                    strokeWidth={value === threshold ? 2 : 1}
                    strokeDasharray={value === threshold ? "8,4" : "4,4"}
                    opacity={value === threshold ? 0.6 : 1}
                  />
                  <line
                    x1={padding.left}
                    y1={yScale(value)}
                    x2={padding.left + plotWidth}
                    y2={yScale(value)}
                    stroke={value === threshold ? "#003B73" : "#E5E5E5"}
                    strokeWidth={value === threshold ? 2 : 1}
                    strokeDasharray={value === threshold ? "8,4" : "4,4"}
                    opacity={value === threshold ? 0.6 : 1}
                  />
                </g>
              ))}
              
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
              
              {/* Axis ticks - showing 4, 5, 6, 7, 8, 9, 10 */}
              {[4, 5, 6, 7, 8, 9, 10].map(value => (
                <g key={`tick-${value}`}>
                  <text
                    x={xScale(value)}
                    y={padding.top + plotHeight + 20}
                    textAnchor="middle"
                    className="text-xs fill-ba-medium-gray"
                    fontWeight={value === threshold ? 'bold' : 'normal'}
                  >
                    {value}
                  </text>
                  <text
                    x={padding.left - 10}
                    y={yScale(value) + 4}
                    textAnchor="end"
                    className="text-xs fill-ba-medium-gray"
                    fontWeight={value === threshold ? 'bold' : 'normal'}
                  >
                    {value}
                  </text>
                </g>
              ))}
              
              {/* Quadrant labels - centered in each quadrant */}
              {/* Strategic (top-left) */}
              <text 
                x={padding.left + plotWidth * 0.25} 
                y={padding.top + plotHeight * 0.15} 
                textAnchor="middle" 
                className="text-sm font-bold fill-[#9C5700] uppercase tracking-wider"
              >
                Strategic
              </text>
              {/* Champions (top-right) */}
              <text 
                x={padding.left + plotWidth * 0.75} 
                y={padding.top + plotHeight * 0.15} 
                textAnchor="middle" 
                className="text-sm font-bold fill-[#006400] uppercase tracking-wider"
              >
                Champions
              </text>
              {/* Foundation (bottom-left) */}
              <text 
                x={padding.left + plotWidth * 0.25} 
                y={padding.top + plotHeight * 0.85} 
                textAnchor="middle" 
                className="text-sm font-bold fill-[#8B0000] uppercase tracking-wider"
              >
                Foundation
              </text>
              {/* Quick Wins (bottom-right) */}
              <text 
                x={padding.left + plotWidth * 0.75} 
                y={padding.top + plotHeight * 0.85} 
                textAnchor="middle" 
                className="text-sm font-bold fill-[#0077A3] uppercase tracking-wider"
              >
                Quick Wins
              </text>
              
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
            
            {/* Hover Tooltip - shows company info on hover */}
            <AnimatePresence>
              {hoveredCompany && !selectedCompany && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute z-40 bg-ba-dark-blue text-white px-3 py-2 rounded-lg shadow-xl pointer-events-none"
                  style={{
                    left: `${(xScale(hoveredCompany.feasibilityScore) / matrixWidth) * 100}%`,
                    top: `${(yScale(hoveredCompany.impactScore) / matrixHeight) * 100}%`,
                    transform: 'translate(-50%, -100%) translateY(-15px)',
                    minWidth: '200px',
                    maxWidth: '280px'
                  }}
                >
                  <div className="text-sm font-bold mb-1">{hoveredCompany.company}</div>
                  <div className="text-xs text-ba-light-blue mb-1">
                    {tierColors[hoveredCompany.tier].label} • {hoveredCompany.cohort}
                  </div>
                  <div className="flex gap-4 text-xs">
                    <span>Impact: <strong>{hoveredCompany.impactScore.toFixed(1)}</strong></span>
                    <span>Feasibility: <strong>{hoveredCompany.feasibilityScore.toFixed(1)}</strong></span>
                  </div>
                  <div className="text-xs text-gray-300 mt-1">
                    {hoveredCompany.aiReadinessSignal}
                  </div>
                  <div className="text-xs text-ba-light-blue mt-2 border-t border-ba-light-blue/30 pt-1">
                    Click to edit scores
                  </div>
                  {/* Arrow pointer */}
                  <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-full">
                    <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-ba-dark-blue"></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Click-to-Edit Tooltip */}
            <AnimatePresence>
              {selectedCompany && (
                <div 
                  className="absolute"
                  style={{
                    left: `${(xScale(selectedCompany.feasibilityScore) / matrixWidth) * 100}%`,
                    top: `${(yScale(selectedCompany.impactScore) / matrixHeight) * 100}%`,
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
            Object.entries(tierColors).map(([tier, config]) => (
              <div key={tier} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: config.text }}
                />
                <span className="text-sm text-ba-charcoal">{config.label}</span>
              </div>
            ))
          ) : (
            Object.entries(cohortColors).map(([cohort, color]) => (
              <div key={cohort} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: color }}
                />
                <span className="text-sm text-ba-charcoal">{cohort}</span>
              </div>
            ))
          )}
        </motion.div>
      </div>
    </section>
  );
}
