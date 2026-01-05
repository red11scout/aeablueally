// HyperFormula Calculation Engine for AEA Portfolio AI Transformation
// Provides deterministic, real-time calculations for Priority Scores, Tier assignments, and Financial Projections

import { HyperFormula, RawCellContent } from 'hyperformula';
import { create } from 'zustand';
import { portfolioData, Company } from './portfolioData';

// Initialize HyperFormula with GPL license
const hf = HyperFormula.buildEmpty({
  licenseKey: 'gpl-v3',
});

// Create sheets for calculations - addSheet returns sheet name, use getSheetId to get numeric ID
hf.addSheet('Portfolio');
hf.addSheet('Assumptions');
hf.addSheet('Calculations');

const portfolioSheetId = hf.getSheetId('Portfolio')!;
const assumptionsSheetId = hf.getSheetId('Assumptions')!;
const calculationsSheetId = hf.getSheetId('Calculations')!;

// Initialize Portfolio sheet with company data
// Columns: Company, Impact, Feasibility, Priority, Tier, Revenue (numeric estimate)
const portfolioHeaders: RawCellContent[][] = [['Company', 'Impact', 'Feasibility', 'Priority', 'Tier', 'RevenueEst']];
const portfolioRows: RawCellContent[][] = portfolioData.map((company) => {
  // Parse revenue estimate to numeric value (in millions)
  let revenueNum = 0;
  const rev = company.revenueEst;
  if (rev.includes('B')) {
    const match = rev.match(/[\d.]+/);
    revenueNum = match ? parseFloat(match[0]) * 1000 : 0;
  } else if (rev.includes('M')) {
    const match = rev.match(/[\d.]+/);
    revenueNum = match ? parseFloat(match[0]) : 0;
  }
  return [company.company, company.impactScore, company.feasibilityScore, company.priorityScore, company.tier, revenueNum];
});

hf.setSheetContent(portfolioSheetId, [...portfolioHeaders, ...portfolioRows]);

// Initialize Assumptions sheet
const assumptionsData: RawCellContent[][] = [
  ['Parameter', 'Value'],
  ['Capture Rate', 0.15],
  ['EBITDA Margin', 0.20],
  ['Hold Period', 5],
  ['Exit Multiple Lift', 1.25],
  ['Total Portfolio Revenue', 21500], // $21.5B in millions
  ['Total Employees', 70000],
];
hf.setSheetContent(assumptionsSheetId, assumptionsData);

// Initialize Calculations sheet with formulas
const calculationsData: RawCellContent[][] = [
  ['Metric', 'Value'],
  ['Tier 1 Count', '=COUNTIF(Portfolio!E2:E55,1)'],
  ['Tier 2 Count', '=COUNTIF(Portfolio!E2:E55,2)'],
  ['Tier 3 Count', '=COUNTIF(Portfolio!E2:E55,3)'],
  ['Avg Impact Score', '=AVERAGE(Portfolio!B2:B55)'],
  ['Avg Feasibility Score', '=AVERAGE(Portfolio!C2:C55)'],
  ['Tier 1 Revenue', '=SUMIF(Portfolio!E2:E55,1,Portfolio!F2:F55)'],
  ['Tier 2 Revenue', '=SUMIF(Portfolio!E2:E55,2,Portfolio!F2:F55)'],
  ['Tier 3 Revenue', '=SUMIF(Portfolio!E2:E55,3,Portfolio!F2:F55)'],
  ['Tier 1 EBITDA Impact', '=B7*Assumptions!B2*Assumptions!B3'],
  ['Tier 2 EBITDA Impact', '=B8*Assumptions!B2*Assumptions!B3*0.7'],
  ['Tier 3 EBITDA Impact', '=B9*Assumptions!B2*Assumptions!B3*0.4'],
  ['Total Annual EBITDA Impact', '=B10+B11+B12'],
  ['Exit Value Low', '=B13*Assumptions!B4'],
  ['Exit Value High', '=B13*Assumptions!B4*Assumptions!B5'],
  ['Companies with High Impact', '=COUNTIF(Portfolio!B2:B55,">=8")'],
  ['Companies with High Feasibility', '=COUNTIF(Portfolio!C2:C55,">=8")'],
  ['Champions Count', '=SUMPRODUCT((Portfolio!B2:B55>=8)*(Portfolio!C2:C55>=8))'],
];
hf.setSheetContent(calculationsSheetId, calculationsData);

// Calculate tier based on impact and feasibility scores
function calculateTier(impact: number, feasibility: number): 1 | 2 | 3 {
  const priority = impact * feasibility;
  if (impact >= 8 && feasibility >= 7.5 && priority >= 60) return 1;
  if (impact >= 6.5 && feasibility >= 6 && priority >= 40) return 2;
  return 3;
}

// Calculate quadrant based on impact and feasibility scores
function calculateQuadrant(impact: number, feasibility: number): 'Champion' | 'Quick Win' | 'Strategic' | 'Foundation' {
  if (impact >= 8 && feasibility >= 8) return 'Champion';
  if (impact >= 6 && impact < 8 && feasibility >= 7.5) return 'Quick Win';
  if (impact >= 7 && feasibility >= 6 && feasibility < 7.5) return 'Strategic';
  return 'Foundation';
}

// Zustand store for state management
interface CalculationState {
  companies: Company[];
  assumptions: {
    captureRate: number;
    ebitdaMargin: number;
    holdPeriod: number;
    exitMultipleLift: number;
  };
  calculatedMetrics: {
    tier1Count: number;
    tier2Count: number;
    tier3Count: number;
    avgImpact: number;
    avgFeasibility: number;
    tier1Revenue: number;
    tier2Revenue: number;
    tier3Revenue: number;
    tier1EbitdaImpact: number;
    tier2EbitdaImpact: number;
    tier3EbitdaImpact: number;
    totalEbitdaImpact: number;
    exitValueLow: number;
    exitValueHigh: number;
    championsCount: number;
    highImpactCount: number;
    highFeasibilityCount: number;
  };
  selectedScenario: 'Conservative' | 'Base Case' | 'Aggressive';
  filters: {
    tier: number | null;
    cohort: string | null;
    investmentGroup: string | null;
    industry: string | null;
  };
  colorBy: 'tier' | 'cohort';
  
  // Actions
  updateCompanyScore: (companyId: number, field: 'impactScore' | 'feasibilityScore', value: number) => void;
  updateAssumption: (param: 'captureRate' | 'ebitdaMargin' | 'holdPeriod' | 'exitMultipleLift', value: number) => void;
  setScenario: (scenario: 'Conservative' | 'Base Case' | 'Aggressive') => void;
  setFilter: (filterType: 'tier' | 'cohort' | 'investmentGroup' | 'industry', value: string | number | null) => void;
  setColorBy: (colorBy: 'tier' | 'cohort') => void;
  recalculate: () => void;
  getFilteredCompanies: () => Company[];
}

export const useCalculationStore = create<CalculationState>((set, get) => ({
  companies: portfolioData.map(c => ({ ...c })),
  assumptions: {
    captureRate: 0.15,
    ebitdaMargin: 0.20,
    holdPeriod: 5,
    exitMultipleLift: 1.25,
  },
  calculatedMetrics: {
    tier1Count: 12,
    tier2Count: 24,
    tier3Count: 18,
    avgImpact: 7.3,
    avgFeasibility: 7.0,
    tier1Revenue: 10000,
    tier2Revenue: 10000,
    tier3Revenue: 1500,
    tier1EbitdaImpact: 300,
    tier2EbitdaImpact: 210,
    tier3EbitdaImpact: 60,
    totalEbitdaImpact: 570,
    exitValueLow: 2850,
    exitValueHigh: 3562.5,
    championsCount: 10,
    highImpactCount: 24,
    highFeasibilityCount: 20,
  },
  selectedScenario: 'Base Case',
  filters: {
    tier: null,
    cohort: null,
    investmentGroup: null,
    industry: null,
  },
  colorBy: 'tier',

  updateCompanyScore: (companyId, field, value) => {
    const startTime = performance.now();
    
    set((state) => {
      const companies = state.companies.map((company) => {
        if (company.id === companyId) {
          const newCompany = { ...company, [field]: value };
          // Recalculate priority score
          newCompany.priorityScore = newCompany.impactScore * newCompany.feasibilityScore;
          // Recalculate tier
          newCompany.tier = calculateTier(newCompany.impactScore, newCompany.feasibilityScore);
          // Recalculate quadrant
          newCompany.quadrant = calculateQuadrant(newCompany.impactScore, newCompany.feasibilityScore);
          return newCompany;
        }
        return company;
      });
      return { companies };
    });

    // Update HyperFormula
    const companyIndex = get().companies.findIndex(c => c.id === companyId);
    if (companyIndex >= 0) {
      const col = field === 'impactScore' ? 1 : 2;
      hf.setCellContents({ sheet: portfolioSheetId, row: companyIndex + 1, col }, value);
      
      // Update priority score in HyperFormula
      const company = get().companies[companyIndex];
      hf.setCellContents({ sheet: portfolioSheetId, row: companyIndex + 1, col: 3 }, company.priorityScore);
      hf.setCellContents({ sheet: portfolioSheetId, row: companyIndex + 1, col: 4 }, company.tier);
    }

    // Recalculate metrics
    get().recalculate();
    
    const endTime = performance.now();
    console.log(`Calculation completed in ${(endTime - startTime).toFixed(2)}ms`);
  },

  updateAssumption: (param, value) => {
    const startTime = performance.now();
    
    set((state) => ({
      assumptions: { ...state.assumptions, [param]: value }
    }));

    // Update HyperFormula assumptions
    const rowMap: Record<string, number> = {
      captureRate: 1,
      ebitdaMargin: 2,
      holdPeriod: 3,
      exitMultipleLift: 4,
    };
    hf.setCellContents({ sheet: assumptionsSheetId, row: rowMap[param], col: 1 }, value);

    // Recalculate metrics
    get().recalculate();
    
    const endTime = performance.now();
    console.log(`Assumption update completed in ${(endTime - startTime).toFixed(2)}ms`);
  },

  setScenario: (scenario) => {
    const scenarios: Record<string, { captureRate: number; ebitdaMargin: number; holdPeriod: number; exitMultipleLift: number }> = {
      'Conservative': { captureRate: 0.10, ebitdaMargin: 0.15, holdPeriod: 5, exitMultipleLift: 1.0 },
      'Base Case': { captureRate: 0.15, ebitdaMargin: 0.20, holdPeriod: 5, exitMultipleLift: 1.25 },
      'Aggressive': { captureRate: 0.25, ebitdaMargin: 0.25, holdPeriod: 5, exitMultipleLift: 1.5 },
    };
    
    set({ selectedScenario: scenario, assumptions: scenarios[scenario] });
    
    // Update all assumptions in HyperFormula
    const s = scenarios[scenario];
    hf.setCellContents({ sheet: assumptionsSheetId, row: 1, col: 1 }, s.captureRate);
    hf.setCellContents({ sheet: assumptionsSheetId, row: 2, col: 1 }, s.ebitdaMargin);
    hf.setCellContents({ sheet: assumptionsSheetId, row: 3, col: 1 }, s.holdPeriod);
    hf.setCellContents({ sheet: assumptionsSheetId, row: 4, col: 1 }, s.exitMultipleLift);
    
    get().recalculate();
  },

  setFilter: (filterType, value) => {
    set((state) => ({
      filters: { ...state.filters, [filterType]: value }
    }));
  },

  setColorBy: (colorBy) => {
    set({ colorBy });
  },

  recalculate: () => {
    const { companies, assumptions } = get();
    
    // Calculate metrics from companies array (faster than HyperFormula for simple aggregations)
    const tier1Companies = companies.filter(c => c.tier === 1);
    const tier2Companies = companies.filter(c => c.tier === 2);
    const tier3Companies = companies.filter(c => c.tier === 3);
    
    const parseRevenue = (rev: string): number => {
      if (rev.includes('B')) {
        const match = rev.match(/[\d.]+/);
        return match ? parseFloat(match[0]) * 1000 : 0;
      } else if (rev.includes('M')) {
        const match = rev.match(/[\d.]+/);
        return match ? parseFloat(match[0]) : 0;
      }
      return 0;
    };
    
    const tier1Revenue = tier1Companies.reduce((sum, c) => sum + parseRevenue(c.revenueEst), 0);
    const tier2Revenue = tier2Companies.reduce((sum, c) => sum + parseRevenue(c.revenueEst), 0);
    const tier3Revenue = tier3Companies.reduce((sum, c) => sum + parseRevenue(c.revenueEst), 0);
    
    const avgImpact = companies.reduce((sum, c) => sum + c.impactScore, 0) / companies.length;
    const avgFeasibility = companies.reduce((sum, c) => sum + c.feasibilityScore, 0) / companies.length;
    
    // Calculate EBITDA impacts using assumptions
    const tier1EbitdaImpact = tier1Revenue * assumptions.captureRate * assumptions.ebitdaMargin;
    const tier2EbitdaImpact = tier2Revenue * assumptions.captureRate * assumptions.ebitdaMargin * 0.7;
    const tier3EbitdaImpact = tier3Revenue * assumptions.captureRate * assumptions.ebitdaMargin * 0.4;
    const totalEbitdaImpact = tier1EbitdaImpact + tier2EbitdaImpact + tier3EbitdaImpact;
    
    const exitValueLow = totalEbitdaImpact * assumptions.holdPeriod;
    const exitValueHigh = totalEbitdaImpact * assumptions.holdPeriod * assumptions.exitMultipleLift;
    
    const championsCount = companies.filter(c => c.impactScore >= 8 && c.feasibilityScore >= 8).length;
    const highImpactCount = companies.filter(c => c.impactScore >= 8).length;
    const highFeasibilityCount = companies.filter(c => c.feasibilityScore >= 8).length;
    
    set({
      calculatedMetrics: {
        tier1Count: tier1Companies.length,
        tier2Count: tier2Companies.length,
        tier3Count: tier3Companies.length,
        avgImpact: Math.round(avgImpact * 10) / 10,
        avgFeasibility: Math.round(avgFeasibility * 10) / 10,
        tier1Revenue,
        tier2Revenue,
        tier3Revenue,
        tier1EbitdaImpact: Math.round(tier1EbitdaImpact),
        tier2EbitdaImpact: Math.round(tier2EbitdaImpact),
        tier3EbitdaImpact: Math.round(tier3EbitdaImpact),
        totalEbitdaImpact: Math.round(totalEbitdaImpact),
        exitValueLow: Math.round(exitValueLow),
        exitValueHigh: Math.round(exitValueHigh),
        championsCount,
        highImpactCount,
        highFeasibilityCount,
      }
    });
  },

  getFilteredCompanies: () => {
    const { companies, filters } = get();
    return companies.filter((company) => {
      if (filters.tier !== null && company.tier !== filters.tier) return false;
      if (filters.cohort !== null && company.cohort !== filters.cohort) return false;
      if (filters.investmentGroup !== null && company.investmentGroup !== filters.investmentGroup) return false;
      if (filters.industry !== null && company.industry !== filters.industry) return false;
      return true;
    });
  },
}));

// Initialize calculations on load
useCalculationStore.getState().recalculate();

// Export HyperFormula instance for advanced use cases
export { hf };
