import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import { useLocation } from 'wouter';
import InvestmentGroupFilter from './InvestmentGroupFilter';
import { useFilter } from '@/contexts/FilterContext';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Overview', href: '#imperative-section' },
  { label: 'Matrix', href: '#matrix-section' },
  { label: 'Calculator', href: '#calculator-section' },
  { label: 'Tiers', href: '#tiers-section' },
  { label: 'Cohorts', href: '#cohorts-section' },
  { label: 'Roadmap', href: '#roadmap-section' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, navigate] = useLocation();
  const { selectedGroups } = useFilter();
  
  // Generate report URL with current filter state
  const generateReportUrl = () => {
    const groupsParam = Array.from(selectedGroups).join(',');
    const dateParam = new Date().toISOString().split('T')[0];
    return `/report?groups=${encodeURIComponent(groupsParam)}&date=${dateParam}`;
  };
  
  const handleGenerateReport = () => {
    const reportUrl = generateReportUrl();
    navigate(reportUrl);
    setIsMobileMenuOpen(false);
  };
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };
  
  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-sm shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a 
              href="#" 
              className="flex items-center"
            >
              <img 
                src={isScrolled ? "/images/blueally-logo-dark.png" : "/images/blueally-logo-white.png"}
                alt="BlueAlly" 
                className="h-8 md:h-10 transition-all duration-300"
              />
            </a>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    isScrolled 
                      ? 'text-ba-charcoal hover:text-ba-dark-blue hover:bg-ba-light-gray' 
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              {/* Investment Group Filter */}
              <div className="ml-2 pl-2 border-l border-current/20">
                <InvestmentGroupFilter isScrolled={isScrolled} />
              </div>
              
              {/* Generate Report Button */}
              <Button
                onClick={handleGenerateReport}
                size="sm"
                className={`ml-3 gap-2 ${
                  isScrolled 
                    ? 'bg-ba-dark-blue text-white hover:bg-ba-dark-blue/90' 
                    : 'bg-white text-ba-dark-blue hover:bg-white/90'
                }`}
              >
                <FileText className="w-4 h-4" />
                Report
              </Button>
            </div>
            
            {/* Mobile: Filter + Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              <InvestmentGroupFilter isScrolled={isScrolled} />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 transition-colors ${
                  isScrolled ? 'text-ba-dark-blue' : 'text-white'
                }`}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-white shadow-lg md:hidden"
          >
            <div className="container py-4">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className="px-4 py-3 text-left text-ba-charcoal hover:text-ba-dark-blue hover:bg-ba-light-gray transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
                
                {/* Mobile Generate Report Button */}
                <button
                  onClick={handleGenerateReport}
                  className="px-4 py-3 text-left text-ba-dark-blue font-semibold hover:bg-ba-light-gray transition-colors flex items-center gap-2 border-t border-gray-200 mt-2 pt-4"
                >
                  <FileText className="w-4 h-4" />
                  Generate Report
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
