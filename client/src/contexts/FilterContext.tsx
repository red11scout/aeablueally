import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';
import { portfolioData, Company, InvestmentGroup, INVESTMENT_GROUPS } from '@/lib/portfolioData';

interface FilterContextType {
  selectedGroups: Set<InvestmentGroup>;
  toggleGroup: (group: InvestmentGroup) => void;
  selectAll: () => void;
  clearAll: () => void;
  filteredCompanies: Company[];
  allCompanies: Company[];
  totalCompanies: number;
  filteredCount: number;
  isGroupSelected: (group: InvestmentGroup) => boolean;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  // Initialize with all groups selected
  const [selectedGroups, setSelectedGroups] = useState<Set<InvestmentGroup>>(
    new Set(INVESTMENT_GROUPS)
  );

  const toggleGroup = useCallback((group: InvestmentGroup) => {
    setSelectedGroups(prev => {
      const newSet = new Set(prev);
      if (newSet.has(group)) {
        // Don't allow deselecting if it's the last one
        if (newSet.size > 1) {
          newSet.delete(group);
        }
      } else {
        newSet.add(group);
      }
      return newSet;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelectedGroups(new Set(INVESTMENT_GROUPS));
  }, []);

  const clearAll = useCallback(() => {
    // Keep at least one selected (first one)
    setSelectedGroups(new Set([INVESTMENT_GROUPS[0]]));
  }, []);

  const isGroupSelected = useCallback((group: InvestmentGroup) => {
    return selectedGroups.has(group);
  }, [selectedGroups]);

  const filteredCompanies = useMemo(() => {
    return portfolioData.filter(company => selectedGroups.has(company.investmentGroup));
  }, [selectedGroups]);

  const value = useMemo(() => ({
    selectedGroups,
    toggleGroup,
    selectAll,
    clearAll,
    filteredCompanies,
    allCompanies: portfolioData,
    totalCompanies: portfolioData.length,
    filteredCount: filteredCompanies.length,
    isGroupSelected,
  }), [selectedGroups, toggleGroup, selectAll, clearAll, filteredCompanies, isGroupSelected]);

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
}

// Helper function to get short display name for investment groups
export function getGroupShortName(group: InvestmentGroup): string {
  switch (group) {
    case 'Middle Market Private Equity':
      return 'Middle Market';
    case 'Small Business Private Equity':
      return 'Small Business';
    case 'Elevate':
      return 'Elevate';
    default:
      return group;
  }
}

// Helper function to get group color
export function getGroupColor(group: InvestmentGroup): string {
  switch (group) {
    case 'Middle Market Private Equity':
      return '#003B73'; // Dark Blue
    case 'Small Business Private Equity':
      return '#00A3E0'; // Light Blue
    case 'Elevate':
      return '#00B34A'; // Green
    default:
      return '#6B7280';
  }
}
