// AEA Portfolio Data - 54 Companies with Impact/Feasibility Scores
// Data source: aea_ai_transformation_matrix.xlsx

export type InvestmentGroup = 'Small Business Private Equity' | 'Middle Market Private Equity' | 'Elevate';

export interface Company {
  id: number;
  company: string;
  industry: string;
  investmentGroup: InvestmentGroup;
  revenueEst: string;
  employeesEst: string;
  impactScore: number;
  feasibilityScore: number;
  priorityScore: number;
  tier: 1 | 2 | 3;
  cohort: 'Healthcare' | 'Industrial' | 'Services' | 'Consumer' | 'Logistics';
  quadrant: 'Champion' | 'Quick Win' | 'Strategic' | 'Foundation';
  aiReadinessSignal: string;
}

export const INVESTMENT_GROUPS: InvestmentGroup[] = [
  'Middle Market Private Equity',
  'Small Business Private Equity',
  'Elevate'
];

export const portfolioData: Company[] = [
  // Middle Market Private Equity Companies (22 companies)
  { id: 1, company: "Redwood Logistics", industry: "Logistics", investmentGroup: "Middle Market Private Equity", revenueEst: "$1B+", employeesEst: "1,000+", impactScore: 9.5, feasibilityScore: 9.0, priorityScore: 85.5, tier: 1, cohort: "Logistics", quadrant: "Champion", aiReadinessSignal: "RedwoodConnect iPaaS, AI supply chain, ML mode selection" },
  { id: 2, company: "NES Fircroft", industry: "Staffing", investmentGroup: "Middle Market Private Equity", revenueEst: "$1.5B+", employeesEst: "3,000+", impactScore: 9.0, feasibilityScore: 8.5, priorityScore: 76.5, tier: 1, cohort: "Services", quadrant: "Champion", aiReadinessSignal: "AI candidate matching for engineering workforce" },
  { id: 3, company: "Excelitas Technologies Corp.", industry: "Industrials", investmentGroup: "Middle Market Private Equity", revenueEst: "$1B+", employeesEst: "7,500+", impactScore: 9.0, feasibilityScore: 8.0, priorityScore: 72.0, tier: 1, cohort: "Industrial", quadrant: "Champion", aiReadinessSignal: "AI-enabled photonics & sensors" },
  { id: 4, company: "Polygon Holding AB", industry: "Services", investmentGroup: "Middle Market Private Equity", revenueEst: "$900M+", employeesEst: "5,500+", impactScore: 8.5, feasibilityScore: 8.5, priorityScore: 72.25, tier: 1, cohort: "Services", quadrant: "Champion", aiReadinessSignal: "IoT sensors, data analytics, remote monitoring" },
  { id: 5, company: "Huge", industry: "Digital Services", investmentGroup: "Middle Market Private Equity", revenueEst: "$300M+", employeesEst: "1,200+", impactScore: 8.0, feasibilityScore: 8.5, priorityScore: 68.0, tier: 1, cohort: "Services", quadrant: "Champion", aiReadinessSignal: "Data-driven experience design practice" },
  { id: 6, company: "Ascential Technologies", industry: "Industrials", investmentGroup: "Middle Market Private Equity", revenueEst: "$500M+", employeesEst: "2,000+", impactScore: 8.5, feasibilityScore: 7.5, priorityScore: 63.75, tier: 1, cohort: "Industrial", quadrant: "Strategic", aiReadinessSignal: "AI-ready infrastructure, MedTech automation" },
  { id: 7, company: "TricorBraun Holdings, Inc.", industry: "Industrials", investmentGroup: "Middle Market Private Equity", revenueEst: "$3B+", employeesEst: "2,000+", impactScore: 8.5, feasibilityScore: 7.0, priorityScore: 59.5, tier: 2, cohort: "Industrial", quadrant: "Strategic", aiReadinessSignal: "3D packaging design, supply chain AI exploring" },
  { id: 8, company: "Traeger Pellet Grills Holdings, LLC", industry: "Consumer", investmentGroup: "Middle Market Private Equity", revenueEst: "$800M+", employeesEst: "850+", impactScore: 8.0, feasibilityScore: 7.5, priorityScore: 60.0, tier: 2, cohort: "Consumer", quadrant: "Strategic", aiReadinessSignal: "IoT WiFIRE grills, cloud cooking analytics" },
  { id: 9, company: "Jack's Family Restaurants", industry: "Consumer", investmentGroup: "Middle Market Private Equity", revenueEst: "$450M+", employeesEst: "5,000+", impactScore: 8.0, feasibilityScore: 7.0, priorityScore: 56.0, tier: 2, cohort: "Consumer", quadrant: "Strategic", aiReadinessSignal: "Tech-focused CTO, online ordering, loyalty" },
  { id: 10, company: "BMS Enterprises", industry: "Services", investmentGroup: "Middle Market Private Equity", revenueEst: "$500M+", employeesEst: "1,500+", impactScore: 7.5, feasibilityScore: 7.5, priorityScore: 56.25, tier: 2, cohort: "Services", quadrant: "Quick Win", aiReadinessSignal: "Tech-enabled disaster recovery" },
  { id: 11, company: "SitelogIQ", industry: "Services", investmentGroup: "Middle Market Private Equity", revenueEst: "$430M+", employeesEst: "600+", impactScore: 7.5, feasibilityScore: 8.0, priorityScore: 60.0, tier: 2, cohort: "Services", quadrant: "Quick Win", aiReadinessSignal: "mySiteIQ facility intelligence platform" },
  { id: 12, company: "Nations Roof", industry: "Industrials", investmentGroup: "Middle Market Private Equity", revenueEst: "$400M+", employeesEst: "1,200+", impactScore: 7.5, feasibilityScore: 7.0, priorityScore: 52.5, tier: 2, cohort: "Industrial", quadrant: "Strategic", aiReadinessSignal: "Hiring Salesforce Developer for AI initiatives" },
  { id: 13, company: "SCIO Automation", industry: "Industrials", investmentGroup: "Middle Market Private Equity", revenueEst: "$200M+", employeesEst: "1,100+", impactScore: 8.0, feasibilityScore: 7.0, priorityScore: 56.0, tier: 2, cohort: "Industrial", quadrant: "Strategic", aiReadinessSignal: "Intelligent automation, smart factory focus" },
  { id: 14, company: "Numotion", industry: "Healthcare", investmentGroup: "Middle Market Private Equity", revenueEst: "$600M+", employeesEst: "3,000+", impactScore: 8.0, feasibilityScore: 6.5, priorityScore: 52.0, tier: 2, cohort: "Healthcare", quadrant: "Strategic", aiReadinessSignal: "LMN Navigator digital workflow platform" },
  { id: 15, company: "Verdesian Life Sciences", industry: "Industrials", investmentGroup: "Middle Market Private Equity", revenueEst: "$300M+", employeesEst: "300+", impactScore: 7.5, feasibilityScore: 7.5, priorityScore: 56.25, tier: 2, cohort: "Industrial", quadrant: "Quick Win", aiReadinessSignal: "Trace Genomics ML partnership, precision ag" },
  { id: 16, company: "ThreeSixty Group, Ltd.", industry: "Consumer", investmentGroup: "Middle Market Private Equity", revenueEst: "$500M+", employeesEst: "500+", impactScore: 7.0, feasibilityScore: 7.5, priorityScore: 52.5, tier: 2, cohort: "Consumer", quadrant: "Quick Win", aiReadinessSignal: "Retail data analytics capabilities" },
  { id: 17, company: "Chemical Guys", industry: "Consumer", investmentGroup: "Middle Market Private Equity", revenueEst: "$100M+", employeesEst: "150+", impactScore: 7.0, feasibilityScore: 7.5, priorityScore: 52.5, tier: 2, cohort: "Consumer", quadrant: "Quick Win", aiReadinessSignal: "Digital-native omnichannel platform" },
  { id: 18, company: "Pave America", industry: "Industrials", investmentGroup: "Middle Market Private Equity", revenueEst: "$500M+", employeesEst: "1,600+", impactScore: 7.0, feasibilityScore: 6.5, priorityScore: 45.5, tier: 2, cohort: "Industrial", quadrant: "Strategic", aiReadinessSignal: "Data-driven dispatch software" },
  { id: 19, company: "Window Nation", industry: "Consumer", investmentGroup: "Middle Market Private Equity", revenueEst: "$250M+", employeesEst: "785+", impactScore: 6.5, feasibilityScore: 7.0, priorityScore: 45.5, tier: 2, cohort: "Consumer", quadrant: "Foundation", aiReadinessSignal: "Wrike AI, hiring AI integration" },
  { id: 20, company: "Spectrum Control", industry: "Industrials", investmentGroup: "Middle Market Private Equity", revenueEst: "$250M+", employeesEst: "1,100+", impactScore: 7.0, feasibilityScore: 6.0, priorityScore: 42.0, tier: 2, cohort: "Industrial", quadrant: "Strategic", aiReadinessSignal: "RF spectrum management" },
  { id: 21, company: "Visual Comfort & Co.", industry: "Consumer", investmentGroup: "Middle Market Private Equity", revenueEst: "$750M+", employeesEst: "1,000+", impactScore: 7.0, feasibilityScore: 6.5, priorityScore: 45.5, tier: 2, cohort: "Consumer", quadrant: "Strategic", aiReadinessSignal: "Digital design tools" },
  { id: 22, company: "TileBar", industry: "Consumer", investmentGroup: "Middle Market Private Equity", revenueEst: "$100M+", employeesEst: "575+", impactScore: 6.5, feasibilityScore: 6.5, priorityScore: 42.25, tier: 3, cohort: "Consumer", quadrant: "Foundation", aiReadinessSignal: "E-commerce visualization tools" },
  { id: 23, company: "AmeriVet Partners Management, Inc.", industry: "Veterinary", investmentGroup: "Middle Market Private Equity", revenueEst: "$140M+", employeesEst: "3,500+", impactScore: 8.5, feasibilityScore: 8.0, priorityScore: 68.0, tier: 1, cohort: "Healthcare", quadrant: "Champion", aiReadinessSignal: "ScribbleVet AI scribing integration" },
  
  // Small Business Private Equity Companies (22 companies)
  { id: 24, company: "ROI CX Solutions", industry: "BPO", investmentGroup: "Small Business Private Equity", revenueEst: "$100M+", employeesEst: "3,000+", impactScore: 9.0, feasibilityScore: 9.0, priorityScore: 81.0, tier: 1, cohort: "Services", quadrant: "Champion", aiReadinessSignal: "AI call center, speech analytics, AI training" },
  { id: 25, company: "Scan Global Logistics", industry: "Logistics", investmentGroup: "Small Business Private Equity", revenueEst: "$2.3B", employeesEst: "4,500+", impactScore: 9.0, feasibilityScore: 8.0, priorityScore: 72.0, tier: 1, cohort: "Logistics", quadrant: "Champion", aiReadinessSignal: "Windward AI partnership, predictive ETAs" },
  { id: 26, company: "Singer Industrial", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "$500M+", employeesEst: "1,500+", impactScore: 7.0, feasibilityScore: 6.0, priorityScore: 42.0, tier: 2, cohort: "Industrial", quadrant: "Strategic", aiReadinessSignal: "Tech-enabled distribution" },
  { id: 27, company: "Montway, Inc.", industry: "Services", investmentGroup: "Small Business Private Equity", revenueEst: "$30M+", employeesEst: "150+", impactScore: 6.5, feasibilityScore: 8.0, priorityScore: 52.0, tier: 2, cohort: "Logistics", quadrant: "Quick Win", aiReadinessSignal: "Merry Montana AI fraud detection tool" },
  { id: 28, company: "Veseris", industry: "Distribution", investmentGroup: "Small Business Private Equity", revenueEst: "$200M+", employeesEst: "300+", impactScore: 6.5, feasibilityScore: 7.5, priorityScore: 48.75, tier: 2, cohort: "Industrial", quadrant: "Quick Win", aiReadinessSignal: "Microsoft Copilot pilot, AI inventory" },
  { id: 29, company: "American Expediting", industry: "Services", investmentGroup: "Small Business Private Equity", revenueEst: "$100M+", employeesEst: "200+", impactScore: 6.5, feasibilityScore: 7.5, priorityScore: 48.75, tier: 2, cohort: "Logistics", quadrant: "Quick Win", aiReadinessSignal: "Dispatch Science AI TMS in use" },
  { id: 30, company: "50 Floor, Inc.", industry: "Consumer", investmentGroup: "Small Business Private Equity", revenueEst: "$150M+", employeesEst: "200+", impactScore: 6.0, feasibilityScore: 6.0, priorityScore: 36.0, tier: 3, cohort: "Consumer", quadrant: "Foundation", aiReadinessSignal: "Shop-at-home digital tools basic" },
  { id: 31, company: "Splash Car Wash", industry: "Consumer", investmentGroup: "Small Business Private Equity", revenueEst: "$100M+", employeesEst: "800+", impactScore: 6.0, feasibilityScore: 6.0, priorityScore: 36.0, tier: 3, cohort: "Consumer", quadrant: "Foundation", aiReadinessSignal: "Subscription and POS data" },
  { id: 32, company: "Barnet Products Corporation", industry: "Consumer", investmentGroup: "Small Business Private Equity", revenueEst: "$50M+", employeesEst: "45+", impactScore: 5.5, feasibilityScore: 5.5, priorityScore: 30.25, tier: 3, cohort: "Consumer", quadrant: "Foundation", aiReadinessSignal: "R&D lab, limited tech" },
  { id: 33, company: "Monroe Engineering", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "$80M+", employeesEst: "200+", impactScore: 6.0, feasibilityScore: 5.5, priorityScore: 33.0, tier: 3, cohort: "Industrial", quadrant: "Foundation", aiReadinessSignal: "VMI programs, digital CAD" },
  { id: 34, company: "WorldWide Electric", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "$75M+", employeesEst: "100+", impactScore: 6.0, feasibilityScore: 6.0, priorityScore: 36.0, tier: 3, cohort: "Industrial", quadrant: "Foundation", aiReadinessSignal: "E-commerce platform basic" },
  { id: 35, company: "Rees Scientific", industry: "Services", investmentGroup: "Small Business Private Equity", revenueEst: "$50M+", employeesEst: "180+", impactScore: 6.5, feasibilityScore: 6.5, priorityScore: 42.25, tier: 3, cohort: "Services", quadrant: "Foundation", aiReadinessSignal: "IoT environmental monitoring" },
  { id: 36, company: "Crane Engineering", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "$100M+", employeesEst: "400+", impactScore: 6.0, feasibilityScore: 5.5, priorityScore: 33.0, tier: 3, cohort: "Industrial", quadrant: "Foundation", aiReadinessSignal: "Fluid processing distribution" },
  { id: 37, company: "Meritus Gas Partners", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "$80M+", employeesEst: "200+", impactScore: 6.0, feasibilityScore: 5.0, priorityScore: 30.0, tier: 3, cohort: "Industrial", quadrant: "Foundation", aiReadinessSignal: "Digital integration needed" },
  { id: 38, company: "Dana Safety Supply", industry: "Services", investmentGroup: "Small Business Private Equity", revenueEst: "$120M+", employeesEst: "300+", impactScore: 6.0, feasibilityScore: 5.5, priorityScore: 33.0, tier: 3, cohort: "Services", quadrant: "Foundation", aiReadinessSignal: "Vehicle upfitting tech basic" },
  { id: 39, company: "P&B Intermodal", industry: "Services", investmentGroup: "Small Business Private Equity", revenueEst: "$75M+", employeesEst: "500+", impactScore: 6.0, feasibilityScore: 5.5, priorityScore: 33.0, tier: 3, cohort: "Logistics", quadrant: "Foundation", aiReadinessSignal: "Container maintenance tech" },
  { id: 40, company: "RED Global", industry: "Staffing", investmentGroup: "Small Business Private Equity", revenueEst: "$200M+", employeesEst: "350+", impactScore: 7.0, feasibilityScore: 6.0, priorityScore: 42.0, tier: 3, cohort: "Services", quadrant: "Strategic", aiReadinessSignal: "SAP/Tech staffing, follow NES model" },
  { id: 41, company: "Impetus Wellness Group", industry: "Consumer", investmentGroup: "Small Business Private Equity", revenueEst: "$50M+", employeesEst: "100+", impactScore: 5.5, feasibilityScore: 5.0, priorityScore: 27.5, tier: 3, cohort: "Consumer", quadrant: "Foundation", aiReadinessSignal: "Contract manufacturing basic" },
  { id: 42, company: "Chemtron RiverBend", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "$20M+", employeesEst: "50+", impactScore: 5.0, feasibilityScore: 4.5, priorityScore: 22.5, tier: 3, cohort: "Industrial", quadrant: "Foundation", aiReadinessSignal: "Water treatment basic" },
  { id: 43, company: "Cimsense", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "N/A", employeesEst: "N/A", impactScore: 7.0, feasibilityScore: 6.0, priorityScore: 42.0, tier: 3, cohort: "Industrial", quadrant: "Strategic", aiReadinessSignal: "Industrial monitoring" },
  { id: 44, company: "Global Precision Products", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "$50M+", employeesEst: "100+", impactScore: 5.5, feasibilityScore: 5.0, priorityScore: 27.5, tier: 3, cohort: "Industrial", quadrant: "Foundation", aiReadinessSignal: "Precision manufacturing" },
  { id: 45, company: "Omega Acquisition Corporation", industry: "Industrials", investmentGroup: "Small Business Private Equity", revenueEst: "$50M+", employeesEst: "100+", impactScore: 5.5, feasibilityScore: 5.0, priorityScore: 27.5, tier: 3, cohort: "Industrial", quadrant: "Foundation", aiReadinessSignal: "Manufacturing operations" },
  
  // Elevate Companies (9 companies)
  { id: 46, company: "American Oncology Network", industry: "Healthcare", investmentGroup: "Elevate", revenueEst: "$1B+", employeesEst: "3,500+", impactScore: 9.5, feasibilityScore: 8.5, priorityScore: 80.75, tier: 1, cohort: "Healthcare", quadrant: "Champion", aiReadinessSignal: "MiBA AI analytics, value-based care platform" },
  { id: 47, company: "Bespoke Partners", industry: "Executive Search", investmentGroup: "Elevate", revenueEst: "$20M+", employeesEst: "50+", impactScore: 8.0, feasibilityScore: 9.5, priorityScore: 76.0, tier: 1, cohort: "Services", quadrant: "Champion", aiReadinessSignal: "Executive Index AI platform already productized" },
  { id: 48, company: "EZ Texting", industry: "Software", investmentGroup: "Elevate", revenueEst: "$50M+", employeesEst: "200+", impactScore: 8.0, feasibilityScore: 9.0, priorityScore: 72.0, tier: 1, cohort: "Services", quadrant: "Champion", aiReadinessSignal: "AI Compose, AI Reply features live" },
  { id: 49, company: "American Dental Companies", industry: "Healthcare", investmentGroup: "Elevate", revenueEst: "$100M+", employeesEst: "500+", impactScore: 7.5, feasibilityScore: 6.5, priorityScore: 48.75, tier: 2, cohort: "Healthcare", quadrant: "Strategic", aiReadinessSignal: "Tech-enabled dental organization" },
  { id: 50, company: "Commonwealth Pain & Spine", industry: "Healthcare", investmentGroup: "Elevate", revenueEst: "$50M+", employeesEst: "300+", impactScore: 7.0, feasibilityScore: 7.0, priorityScore: 49.0, tier: 2, cohort: "Healthcare", quadrant: "Strategic", aiReadinessSignal: "Adonis AI RCM partnership" },
  { id: 51, company: "Cenegenics", industry: "Healthcare", investmentGroup: "Elevate", revenueEst: "$38M+", employeesEst: "100+", impactScore: 7.0, feasibilityScore: 7.5, priorityScore: 52.5, tier: 2, cohort: "Healthcare", quadrant: "Quick Win", aiReadinessSignal: "Cleerly, Prenuvo AI diagnostic partnerships" },
  { id: 52, company: "Mark Spain Real Estate", industry: "Real Estate", investmentGroup: "Elevate", revenueEst: "$100M+", employeesEst: "400+", impactScore: 7.0, feasibilityScore: 7.0, priorityScore: 49.0, tier: 2, cohort: "Services", quadrant: "Strategic", aiReadinessSignal: "VP of Product for AI, SalesPRO App" },
  { id: 53, company: "The Lifetime Value Co.", industry: "Services", investmentGroup: "Elevate", revenueEst: "$100M+", employeesEst: "150+", impactScore: 7.5, feasibilityScore: 7.5, priorityScore: 56.25, tier: 2, cohort: "Services", quadrant: "Quick Win", aiReadinessSignal: "AI-powered data matching algorithms" },
  { id: 54, company: "AS Software", industry: "Software", investmentGroup: "Elevate", revenueEst: "$20M+", employeesEst: "50+", impactScore: 7.0, feasibilityScore: 6.0, priorityScore: 42.0, tier: 3, cohort: "Healthcare", quadrant: "Strategic", aiReadinessSignal: "Medical imaging software" }
];

// Cohort strategy data
export interface CohortStrategy {
  cohort: string;
  companies: number;
  combinedRevenue: string;
  priorityUseCases: string[];
  sharedPlatforms: string[];
  scaleLeverage: string;
}

export const cohortStrategies: CohortStrategy[] = [
  { cohort: "Healthcare", companies: 6, combinedRevenue: "$2B+", priorityUseCases: ["RCM AI", "Clinical Decision Support", "Patient Scheduling", "Care Gap ID"], sharedPlatforms: ["Epic/Athena AI tools", "Adonis RCM"], scaleLeverage: "Shared clinical AI models" },
  { cohort: "Industrial", companies: 15, combinedRevenue: "$8B+", priorityUseCases: ["Predictive Maintenance", "Quality Vision AI", "Demand Forecasting", "Estimation"], sharedPlatforms: ["Azure IoT", "Databricks", "PTC ThingWorx"], scaleLeverage: "Sensor analytics models" },
  { cohort: "Services", companies: 14, combinedRevenue: "$5B+", priorityUseCases: ["AI Candidate Matching", "Churn Prediction", "Workflow Automation", "Knowledge AI"], sharedPlatforms: ["Salesforce Einstein", "Microsoft Copilot"], scaleLeverage: "Customer service models" },
  { cohort: "Consumer", companies: 12, combinedRevenue: "$4B+", priorityUseCases: ["Personalization", "Demand Forecasting", "Marketing AI", "Subscription Analytics"], sharedPlatforms: ["Segment CDP", "Braze", "Shopify AI"], scaleLeverage: "Recommendation engines" },
  { cohort: "Logistics", companies: 5, combinedRevenue: "$5B+", priorityUseCases: ["Route Optimization", "Predictive ETAs", "Capacity Planning", "Document AI"], sharedPlatforms: ["project44", "FourKites", "Samsara"], scaleLeverage: "Transportation models" }
];

// Implementation roadmap data
export interface RoadmapPhase {
  phase: string;
  timeline: string;
  keyActivities: string[];
  deliverables: string[];
  successMetrics: string[];
}

export const implementationRoadmap: RoadmapPhase[] = [
  { phase: "Phase 1: Foundation", timeline: "Months 0-3", keyActivities: ["Appoint AI OP", "Validate tiers", "Negotiate vendors", "Establish CoE"], deliverables: ["AI governance framework", "Vendor contracts", "Tier 1 workshop plans"], successMetrics: ["CoE operational", "40% vendor discount achieved"] },
  { phase: "Phase 2: Wave 1", timeline: "Months 3-9", keyActivities: ["Deploy to 12 Tier 1 companies", "Form cohorts", "Begin Tier 2 discovery"], deliverables: ["Production AI use cases (3-5 per company)", "Cohort playbooks"], successMetrics: ["10-15% EBITDA lift in Tier 1", "Cohorts formed"] },
  { phase: "Phase 3: Cohort Deploy", timeline: "Months 6-15", keyActivities: ["Parallel cohort execution", "Shared model development", "Tier 3 infrastructure"], deliverables: ["Reusable AI assets", "Tier 3 modernization plans"], successMetrics: ["80% companies with AI in production"] },
  { phase: "Phase 4: Scale", timeline: "Months 12-24", keyActivities: ["Cross-portfolio AI assets", "Exit-ready AI capabilities", "Continuous improvement"], deliverables: ["Valuation-enhancing AI documentation", "Knowledge base"], successMetrics: ["25%+ portfolio EBITDA lift", "Exit premium evidence"] }
];

// Financial scenario data
export interface FinancialScenario {
  name: string;
  captureRate: number;
  ebitdaMargin: number;
  holdPeriod: number;
  exitMultipleLift: number;
  annualEbitdaImpactLow: number;
  annualEbitdaImpactHigh: number;
  exitValueLow: number;
  exitValueHigh: number;
}

export const financialScenarios: FinancialScenario[] = [
  { name: "Conservative", captureRate: 0.10, ebitdaMargin: 0.15, holdPeriod: 5, exitMultipleLift: 0.5, annualEbitdaImpactLow: 200, annualEbitdaImpactHigh: 350, exitValueLow: 1000, exitValueHigh: 1750 },
  { name: "Base Case", captureRate: 0.15, ebitdaMargin: 0.20, holdPeriod: 5, exitMultipleLift: 1.0, annualEbitdaImpactLow: 400, annualEbitdaImpactHigh: 600, exitValueLow: 2000, exitValueHigh: 3000 },
  { name: "Aggressive", captureRate: 0.25, ebitdaMargin: 0.25, holdPeriod: 5, exitMultipleLift: 1.5, annualEbitdaImpactLow: 700, annualEbitdaImpactHigh: 1000, exitValueLow: 3500, exitValueHigh: 5000 }
];
