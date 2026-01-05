import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowDown, TrendingUp, Building2, Sparkles } from 'lucide-react';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

function AnimatedCounter({ end, duration = 2, prefix = '', suffix = '', decimals = 0 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  
  useEffect(() => {
    if (!isInView || hasAnimated) return;
    
    setHasAnimated(true);
    const startTime = performance.now();
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      
      // Ease out expo
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentCount = easeOutExpo * end;
      
      setCount(currentCount);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration, isInView, hasAnimated]);
  
  return (
    <span ref={ref} className="metric-counter">
      {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.round(count).toLocaleString()}{suffix}
    </span>
  );
}

interface MetricCardProps {
  value: number;
  label: string;
  sublabel: string;
  prefix?: string;
  suffix?: string;
  icon: React.ReactNode;
  delay?: number;
}

function MetricCard({ value, label, sublabel, prefix = '', suffix = '', icon, delay = 0 }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay + 1.5, ease: "easeOut" }}
      className="bg-white/10 backdrop-blur-sm p-6 border border-white/20"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-white/10 text-white">
          {icon}
        </div>
        <span className="text-white/70 text-sm font-medium uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-white mb-2">
        <AnimatedCounter end={value} prefix={prefix} suffix={suffix} />
      </div>
      <p className="text-white/60 text-sm">{sublabel}</p>
    </motion.div>
  );
}

export default function HeroSection() {
  const [showCTA, setShowCTA] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setShowCTA(true), 2500);
    return () => clearTimeout(timer);
  }, []);
  
  const scrollToContent = () => {
    const element = document.getElementById('imperative-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 hero-gradient"
        style={{
          backgroundImage: 'url(/images/hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay',
        }}
      />
      
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#003B73]/90 via-[#003B73]/80 to-[#00A3E0]/70" />
      
      {/* Content */}
      <div className="relative z-10 container py-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            AEA Investors AI Transformation Strategy
          </span>
        </motion.div>
        
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 max-w-4xl leading-tight"
        >
          <span className="block">54 Companies. $21B Revenue.</span>
          <span className="block mt-2 bg-gradient-to-r from-[#00A3E0] to-[#00B34A] bg-clip-text text-transparent">
            $1B+ AI Opportunity.
          </span>
        </motion.h1>
        
        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-light"
        >
          A systematic approach to portfolio-wide AI transformation that maximizes value creation and accelerates exit readiness.
        </motion.p>
        
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-4xl">
          <MetricCard
            value={54}
            label="Portfolio Companies"
            sublabel="Across 4 investment groups"
            icon={<Building2 className="w-5 h-5" />}
            delay={0}
          />
          <MetricCard
            value={24}
            label="AI-Ready Today"
            sublabel="44% with active initiatives"
            suffix="+"
            icon={<Sparkles className="w-5 h-5" />}
            delay={0.1}
          />
          <MetricCard
            value={1}
            label="Value Creation"
            sublabel="Conservative to aggressive range"
            prefix="$"
            suffix="B+"
            icon={<TrendingUp className="w-5 h-5" />}
            delay={0.2}
          />
        </div>
        
        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: showCTA ? 1 : 0, scale: showCTA ? 1 : 0.9 }}
          transition={{ duration: 0.4 }}
        >
          <button
            onClick={scrollToContent}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#00B34A] text-white font-semibold text-lg hover:bg-[#009940] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore the Strategy
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
