import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-ba-dark-blue text-white py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">AEA AI Transformation</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              A systematic approach to portfolio-wide AI transformation that maximizes value creation and accelerates exit readiness.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#imperative-section" className="hover:text-white transition-colors">
                  AI Imperative
                </a>
              </li>
              <li>
                <a href="#matrix-section" className="hover:text-white transition-colors">
                  Impact-Feasibility Matrix
                </a>
              </li>
              <li>
                <a href="#calculator-section" className="hover:text-white transition-colors">
                  Financial Calculator
                </a>
              </li>
              <li>
                <a href="#roadmap-section" className="hover:text-white transition-colors">
                  Implementation Roadmap
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Key Metrics</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-white/70">Portfolio Companies</span>
                <span className="font-bold">54</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Combined Revenue</span>
                <span className="font-bold">$21B+</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">AI Opportunity</span>
                <span className="font-bold">$1B+</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/50">
              Interactive Executive Decision Platform
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-white/50">Powered by</span>
              <img 
                src="/images/blueally-logo-white.png" 
                alt="BlueAlly" 
                className="h-6"
              />
              <span className="text-sm text-white/70 font-medium">AI</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
