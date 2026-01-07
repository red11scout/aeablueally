import { motion } from 'framer-motion';
import { Check, Filter } from 'lucide-react';
import { useFilter, getGroupShortName, getGroupColor } from '@/contexts/FilterContext';
import { INVESTMENT_GROUPS, InvestmentGroup } from '@/lib/portfolioData';
import { useState, useRef, useEffect } from 'react';

interface InvestmentGroupFilterProps {
  isScrolled?: boolean;
}

export default function InvestmentGroupFilter({ isScrolled = false }: InvestmentGroupFilterProps) {
  const { selectedGroups, toggleGroup, filteredCount, totalCompanies } = useFilter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allSelected = selectedGroups.size === INVESTMENT_GROUPS.length;
  const noneSelected = selectedGroups.size === 0;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Filter Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
          isScrolled
            ? 'bg-ba-light-gray text-ba-dark-blue hover:bg-ba-light-blue/20 border border-ba-light-blue/30'
            : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
        }`}
      >
        <Filter className="w-4 h-4" />
        <span className="hidden sm:inline">
          {allSelected ? 'All Groups' : `${selectedGroups.size} Group${selectedGroups.size !== 1 ? 's' : ''}`}
        </span>
        <span className={`text-xs px-1.5 py-0.5 rounded ${
          isScrolled ? 'bg-ba-dark-blue text-white' : 'bg-white/20 text-white'
        }`}>
          {filteredCount}
        </span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-ba-dark-blue text-white">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Investment Groups</span>
              <span className="text-sm text-white/70">
                {filteredCount} of {totalCompanies} companies
              </span>
            </div>
          </div>

          {/* Options */}
          <div className="p-2">
            {INVESTMENT_GROUPS.map((group) => {
              const isSelected = selectedGroups.has(group);
              const color = getGroupColor(group);
              const shortName = getGroupShortName(group);
              const companyCount = getCompanyCountForGroup(group);

              return (
                <button
                  key={group}
                  onClick={() => toggleGroup(group)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                    isSelected 
                      ? 'bg-ba-light-gray' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  {/* Checkbox */}
                  <div 
                    className={`w-5 h-5 rounded flex items-center justify-center transition-all ${
                      isSelected 
                        ? 'text-white' 
                        : 'border-2 border-gray-300'
                    }`}
                    style={{ backgroundColor: isSelected ? color : 'transparent' }}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>

                  {/* Label */}
                  <div className="flex-1 text-left">
                    <div className="font-medium text-ba-charcoal">{shortName}</div>
                    <div className="text-xs text-gray-500">{companyCount} companies</div>
                  </div>

                  {/* Color indicator */}
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-200 flex justify-between">
            <button
              onClick={() => {
                INVESTMENT_GROUPS.forEach(g => {
                  if (!selectedGroups.has(g)) toggleGroup(g);
                });
              }}
              className="text-sm text-ba-light-blue hover:text-ba-dark-blue font-medium"
            >
              Select All
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-sm text-ba-dark-blue hover:text-ba-light-blue font-medium"
            >
              Done
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Helper function to get company count for a specific group
import { portfolioData } from '@/lib/portfolioData';

function getCompanyCountForGroup(group: InvestmentGroup): number {
  return portfolioData.filter(c => c.investmentGroup === group).length;
}
