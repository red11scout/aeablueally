// Shareable HTML Report Page
// Design: BlueAlly branded report with matrix visualization, financial projections, and tier breakdown
// This page is designed to be shared via URL and printed/exported as needed

import { useEffect, useState, useMemo, useRef } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { 
  portfolioData, 
  Company, 
  InvestmentGroup, 
  INVESTMENT_GROUPS,
  cohortStrategies 
} from '@/lib/portfolioData';
import { Download, Share2, ArrowLeft, Printer, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

// Tier colors matching the main app
const tierColors: Record<number, { bg: string; text: string; label: string }> = {
  1: { bg: '#C6EFCE', text: '#006400', label: 'Tier 1: Champions' },
  2: { bg: '#FFEB9C', text: '#9C5700', label: 'Tier 2: High Potential' },
  3: { bg: '#FFC7CE', text: '#8B0000', label: 'Tier 3: Foundation' },
};

// Parse URL parameters to get filter state
function useReportParams() {
  const searchParams = new URLSearchParams(window.location.search);
  const groupsParam = searchParams.get('groups');
  const dateParam = searchParams.get('date');
  
  const selectedGroups = useMemo(() => {
    if (!groupsParam) return new Set(INVESTMENT_GROUPS);
    const groups = groupsParam.split(',') as InvestmentGroup[];
    return new Set(groups.filter(g => INVESTMENT_GROUPS.includes(g)));
  }, [groupsParam]);
  
  const reportDate = dateParam || new Date().toISOString().split('T')[0];
  
  return { selectedGroups, reportDate };
}

// Static Matrix SVG for the report
function ReportMatrix({ companies }: { companies: Company[] }) {
  const matrixWidth = 500;
  const matrixHeight = 400;
  const padding = { top: 40, right: 40, bottom: 50, left: 60 };
  const plotWidth = matrixWidth - padding.left - padding.right;
  const plotHeight = matrixHeight - padding.top - padding.bottom;
  
  // Scale functions (4-10 range with threshold at 7)
  const xScale = (value: number) => {
    const normalized = (value - 4) / (10 - 4);
    return padding.left + normalized * plotWidth;
  };
  
  const yScale = (value: number) => {
    const normalized = (value - 4) / (10 - 4);
    return padding.top + plotHeight - normalized * plotHeight;
  };
  
  const getCompanyColor = (company: Company) => {
    return tierColors[company.tier].text;
  };
  
  return (
    <svg 
      width="100%"
      height="auto"
      viewBox={`0 0 ${matrixWidth} ${matrixHeight}`}
      className="bg-white border border-gray-200"
    >
      {/* Quadrant backgrounds */}
      <rect x={padding.left} y={padding.top} width={plotWidth / 2} height={plotHeight / 2} fill="#FFEB9C" fillOpacity={0.4} />
      <rect x={padding.left + plotWidth / 2} y={padding.top} width={plotWidth / 2} height={plotHeight / 2} fill="#C6EFCE" fillOpacity={0.5} />
      <rect x={padding.left} y={padding.top + plotHeight / 2} width={plotWidth / 2} height={plotHeight / 2} fill="#FFC7CE" fillOpacity={0.4} />
      <rect x={padding.left + plotWidth / 2} y={padding.top + plotHeight / 2} width={plotWidth / 2} height={plotHeight / 2} fill="#9AE6B4" fillOpacity={0.3} />
      
      {/* Grid lines */}
      <line x1={padding.left + plotWidth / 2} y1={padding.top} x2={padding.left + plotWidth / 2} y2={padding.top + plotHeight} stroke="#003B73" strokeWidth={2} strokeDasharray="5,5" />
      <line x1={padding.left} y1={padding.top + plotHeight / 2} x2={padding.left + plotWidth} y2={padding.top + plotHeight / 2} stroke="#003B73" strokeWidth={2} strokeDasharray="5,5" />
      
      {/* Axis labels */}
      <text x={padding.left + plotWidth / 2} y={matrixHeight - 10} textAnchor="middle" className="text-xs fill-gray-600">Feasibility Score →</text>
      <text x={15} y={padding.top + plotHeight / 2} textAnchor="middle" transform={`rotate(-90, 15, ${padding.top + plotHeight / 2})`} className="text-xs fill-gray-600">Impact Score →</text>
      
      {/* Axis ticks */}
      {[4, 5, 6, 7, 8, 9, 10].map(tick => (
        <g key={`x-${tick}`}>
          <text x={xScale(tick)} y={padding.top + plotHeight + 20} textAnchor="middle" className="text-xs fill-gray-500">{tick}</text>
        </g>
      ))}
      {[4, 5, 6, 7, 8, 9, 10].map(tick => (
        <g key={`y-${tick}`}>
          <text x={padding.left - 10} y={yScale(tick) + 4} textAnchor="end" className="text-xs fill-gray-500">{tick}</text>
        </g>
      ))}
      
      {/* Quadrant labels */}
      <text x={padding.left + plotWidth * 0.25} y={padding.top + 20} textAnchor="middle" className="text-xs font-bold fill-[#9C5700] uppercase">Strategic</text>
      <text x={padding.left + plotWidth * 0.75} y={padding.top + 20} textAnchor="middle" className="text-xs font-bold fill-[#006400] uppercase">Champions</text>
      <text x={padding.left + plotWidth * 0.25} y={padding.top + plotHeight - 10} textAnchor="middle" className="text-xs font-bold fill-[#8B0000] uppercase">Foundation</text>
      <text x={padding.left + plotWidth * 0.75} y={padding.top + plotHeight - 10} textAnchor="middle" className="text-xs font-bold fill-[#0077A3] uppercase">Quick Wins</text>
      
      {/* Company dots */}
      {companies.map((company) => (
        <circle
          key={company.id}
          cx={xScale(company.feasibilityScore)}
          cy={yScale(company.impactScore)}
          r={6}
          fill={getCompanyColor(company)}
          stroke="white"
          strokeWidth={1.5}
        />
      ))}
    </svg>
  );
}

export default function Report() {
  const [, navigate] = useLocation();
  const { selectedGroups, reportDate } = useReportParams();
  const [copied, setCopied] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);
  
  // Filter companies based on URL params
  const filteredCompanies = useMemo(() => {
    return portfolioData.filter(company => selectedGroups.has(company.investmentGroup));
  }, [selectedGroups]);
  
  // Calculate tier breakdown
  const tierBreakdown = useMemo(() => {
    const breakdown = { 1: [] as Company[], 2: [] as Company[], 3: [] as Company[] };
    filteredCompanies.forEach(company => {
      breakdown[company.tier].push(company);
    });
    return breakdown;
  }, [filteredCompanies]);
  
  // Calculate quadrant counts
  const quadrantCounts = useMemo(() => {
    const counts = { Champion: 0, Strategic: 0, 'Quick Win': 0, Foundation: 0 };
    filteredCompanies.forEach(company => {
      counts[company.quadrant]++;
    });
    return counts;
  }, [filteredCompanies]);
  
  // Calculate financial projections (simplified)
  const financialProjections = useMemo(() => {
    const tier1Count = tierBreakdown[1].length;
    const tier2Count = tierBreakdown[2].length;
    const tier3Count = tierBreakdown[3].length;
    
    // Base case assumptions: 15% capture, 20% margin
    const tier1EBITDA = tier1Count * 1.1; // $1.1M per Tier 1 company
    const tier2EBITDA = tier2Count * 0.45; // $450K per Tier 2 company
    const tier3EBITDA = tier3Count * 0.05; // $50K per Tier 3 company
    
    return {
      totalEBITDA: tier1EBITDA + tier2EBITDA + tier3EBITDA,
      tier1EBITDA,
      tier2EBITDA,
      tier3EBITDA,
      totalCompanies: filteredCompanies.length,
      aiReadyCompanies: tier1Count + tier2Count,
    };
  }, [tierBreakdown, filteredCompanies]);
  
  // Get selected group names for display
  const selectedGroupNames = useMemo(() => {
    return Array.from(selectedGroups).map(g => {
      switch (g) {
        case 'Middle Market Private Equity': return 'Middle Market';
        case 'Small Business Private Equity': return 'Small Business';
        case 'Elevate': return 'Elevate';
        default: return g;
      }
    }).join(', ');
  }, [selectedGroups]);
  
  // Copy report URL to clipboard
  const copyReportUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success('Report URL copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy URL');
    }
  };
  
  // Print report
  const printReport = () => {
    window.print();
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - hidden in print */}
      <header className="bg-ba-dark-blue text-white py-4 px-6 print:hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate('/')}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={copyReportUrl}
              className="border-white/30 text-white hover:bg-white/10"
            >
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? 'Copied!' : 'Copy Link'}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={printReport}
              className="border-white/30 text-white hover:bg-white/10"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
          </div>
        </div>
      </header>
      
      {/* Report Content */}
      <div ref={reportRef} className="max-w-6xl mx-auto p-8 print:p-4">
        {/* Report Header */}
        <div className="bg-white border border-gray-200 p-8 mb-6 print:border-0 print:shadow-none">
          <div className="flex items-start justify-between mb-6">
            <div>
              <img 
                src="/blueally-logo-dark.png" 
                alt="BlueAlly" 
                className="h-10 mb-4"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <h1 className="text-3xl font-bold text-ba-dark-blue mb-2">
                AEA Portfolio AI Transformation Report
              </h1>
              <p className="text-ba-medium-gray">
                Generated on {new Date(reportDate).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-ba-medium-gray mb-1">Investment Groups</div>
              <div className="text-ba-dark-blue font-semibold">{selectedGroupNames}</div>
              <div className="text-sm text-ba-medium-gray mt-2">
                {filteredCompanies.length} of {portfolioData.length} companies
              </div>
            </div>
          </div>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-4 gap-4 pt-6 border-t border-gray-200">
            <div className="text-center">
              <div className="text-3xl font-bold text-ba-dark-blue">{filteredCompanies.length}</div>
              <div className="text-sm text-ba-medium-gray">Portfolio Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-ba-green">{tierBreakdown[1].length}</div>
              <div className="text-sm text-ba-medium-gray">Tier 1 Champions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-ba-light-blue">{financialProjections.aiReadyCompanies}</div>
              <div className="text-sm text-ba-medium-gray">AI-Ready Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-ba-dark-blue">${financialProjections.totalEBITDA.toFixed(1)}M</div>
              <div className="text-sm text-ba-medium-gray">Projected EBITDA Impact</div>
            </div>
          </div>
        </div>
        
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Impact-Feasibility Matrix */}
          <div className="bg-white border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-ba-dark-blue mb-4">Impact-Feasibility Matrix</h2>
            <ReportMatrix companies={filteredCompanies} />
            <div className="mt-4 flex justify-center gap-6">
              {Object.entries(tierColors).map(([tier, config]) => (
                <div key={tier} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: config.text }}
                  />
                  <span className="text-xs text-ba-charcoal">{config.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Quadrant Distribution */}
          <div className="bg-white border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-ba-dark-blue mb-4">Quadrant Distribution</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#FFEB9C]/40 p-4 border-l-4 border-[#9C5700]">
                <div className="text-2xl font-bold text-[#9C5700]">{quadrantCounts.Strategic}</div>
                <div className="text-sm font-semibold text-[#9C5700]">Strategic</div>
                <div className="text-xs text-gray-600 mt-1">High Impact, Lower Feasibility</div>
              </div>
              <div className="bg-[#C6EFCE]/50 p-4 border-l-4 border-[#006400]">
                <div className="text-2xl font-bold text-[#006400]">{quadrantCounts.Champion}</div>
                <div className="text-sm font-semibold text-[#006400]">Champions</div>
                <div className="text-xs text-gray-600 mt-1">High Impact, High Feasibility</div>
              </div>
              <div className="bg-[#FFC7CE]/40 p-4 border-l-4 border-[#8B0000]">
                <div className="text-2xl font-bold text-[#8B0000]">{quadrantCounts.Foundation}</div>
                <div className="text-sm font-semibold text-[#8B0000]">Foundation</div>
                <div className="text-xs text-gray-600 mt-1">Lower Impact, Lower Feasibility</div>
              </div>
              <div className="bg-[#9AE6B4]/30 p-4 border-l-4 border-[#0077A3]">
                <div className="text-2xl font-bold text-[#0077A3]">{quadrantCounts['Quick Win']}</div>
                <div className="text-sm font-semibold text-[#0077A3]">Quick Wins</div>
                <div className="text-xs text-gray-600 mt-1">Lower Impact, High Feasibility</div>
              </div>
            </div>
            
            {/* Financial Projections Summary */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-ba-dark-blue mb-3">Financial Projections (Base Case)</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-ba-charcoal">Tier 1 EBITDA Impact</span>
                  <span className="font-semibold text-[#006400]">${financialProjections.tier1EBITDA.toFixed(1)}M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-ba-charcoal">Tier 2 EBITDA Impact</span>
                  <span className="font-semibold text-[#9C5700]">${financialProjections.tier2EBITDA.toFixed(1)}M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-ba-charcoal">Tier 3 EBITDA Impact</span>
                  <span className="font-semibold text-[#8B0000]">${financialProjections.tier3EBITDA.toFixed(1)}M</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                  <span className="text-sm font-semibold text-ba-dark-blue">Total EBITDA Impact</span>
                  <span className="font-bold text-ba-dark-blue">${financialProjections.totalEBITDA.toFixed(1)}M</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Tier Breakdown Tables */}
        <div className="bg-white border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-bold text-ba-dark-blue mb-4">Portfolio Tier Breakdown</h2>
          
          {/* Tier 1 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-[#006400]" />
              <h3 className="font-semibold text-[#006400]">Tier 1: Champions ({tierBreakdown[1].length} companies)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#C6EFCE]/30">
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">Company</th>
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">Industry</th>
                    <th className="text-center p-2 font-semibold text-ba-dark-blue">Impact</th>
                    <th className="text-center p-2 font-semibold text-ba-dark-blue">Feasibility</th>
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">AI Readiness Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {tierBreakdown[1].slice(0, 10).map((company, idx) => (
                    <tr key={company.id} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                      <td className="p-2 font-medium">{company.company}</td>
                      <td className="p-2 text-ba-medium-gray">{company.industry}</td>
                      <td className="p-2 text-center">{company.impactScore.toFixed(1)}</td>
                      <td className="p-2 text-center">{company.feasibilityScore.toFixed(1)}</td>
                      <td className="p-2 text-xs text-ba-medium-gray">{company.aiReadinessSignal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {tierBreakdown[1].length > 10 && (
                <p className="text-xs text-ba-medium-gray mt-2 text-center">
                  + {tierBreakdown[1].length - 10} more companies
                </p>
              )}
            </div>
          </div>
          
          {/* Tier 2 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-[#9C5700]" />
              <h3 className="font-semibold text-[#9C5700]">Tier 2: High Potential ({tierBreakdown[2].length} companies)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#FFEB9C]/30">
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">Company</th>
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">Industry</th>
                    <th className="text-center p-2 font-semibold text-ba-dark-blue">Impact</th>
                    <th className="text-center p-2 font-semibold text-ba-dark-blue">Feasibility</th>
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">AI Readiness Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {tierBreakdown[2].slice(0, 10).map((company, idx) => (
                    <tr key={company.id} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                      <td className="p-2 font-medium">{company.company}</td>
                      <td className="p-2 text-ba-medium-gray">{company.industry}</td>
                      <td className="p-2 text-center">{company.impactScore.toFixed(1)}</td>
                      <td className="p-2 text-center">{company.feasibilityScore.toFixed(1)}</td>
                      <td className="p-2 text-xs text-ba-medium-gray">{company.aiReadinessSignal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {tierBreakdown[2].length > 10 && (
                <p className="text-xs text-ba-medium-gray mt-2 text-center">
                  + {tierBreakdown[2].length - 10} more companies
                </p>
              )}
            </div>
          </div>
          
          {/* Tier 3 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-[#8B0000]" />
              <h3 className="font-semibold text-[#8B0000]">Tier 3: Foundation ({tierBreakdown[3].length} companies)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#FFC7CE]/30">
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">Company</th>
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">Industry</th>
                    <th className="text-center p-2 font-semibold text-ba-dark-blue">Impact</th>
                    <th className="text-center p-2 font-semibold text-ba-dark-blue">Feasibility</th>
                    <th className="text-left p-2 font-semibold text-ba-dark-blue">AI Readiness Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {tierBreakdown[3].slice(0, 10).map((company, idx) => (
                    <tr key={company.id} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                      <td className="p-2 font-medium">{company.company}</td>
                      <td className="p-2 text-ba-medium-gray">{company.industry}</td>
                      <td className="p-2 text-center">{company.impactScore.toFixed(1)}</td>
                      <td className="p-2 text-center">{company.feasibilityScore.toFixed(1)}</td>
                      <td className="p-2 text-xs text-ba-medium-gray">{company.aiReadinessSignal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {tierBreakdown[3].length > 10 && (
                <p className="text-xs text-ba-medium-gray mt-2 text-center">
                  + {tierBreakdown[3].length - 10} more companies
                </p>
              )}
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="bg-ba-dark-blue text-white p-6 print:bg-gray-100 print:text-ba-dark-blue">
          <div className="flex items-center justify-between">
            <div>
              <img 
                src="/blueally-logo-white.png" 
                alt="BlueAlly" 
                className="h-8 mb-2 print:hidden"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <p className="text-sm opacity-80 print:opacity-100">
                Powered by BlueAlly AI • Confidential
              </p>
            </div>
            <div className="text-right text-sm opacity-80 print:opacity-100">
              <p>Report generated: {new Date().toLocaleString()}</p>
              <p>AEA Investors Portfolio AI Transformation Strategy</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Print Styles */}
      <style>{`
        @media print {
          body { 
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .print\\:hidden { display: none !important; }
          .print\\:border-0 { border: 0 !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          .print\\:p-4 { padding: 1rem !important; }
          .print\\:bg-gray-100 { background-color: #f3f4f6 !important; }
          .print\\:text-ba-dark-blue { color: #003B73 !important; }
          .print\\:opacity-100 { opacity: 1 !important; }
        }
      `}</style>
    </div>
  );
}
