import React, { useEffect, useState } from "react";
import { TrendingUp, CheckCircle2, Star, Award, ExternalLink, Globe, ArrowRight } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Badge } from "../ui/Badge";
import { achievements } from "../../data/achievements";

const iconMap = {
  TrendingUp,
  CheckCircle2,
  Star,
  Award,
};

function ProgressBar({ progressWidth, targetValue, valueSuffix, label, highlight }) {
  const [width, setWidth] = useState(0);
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    let counterInterval;
    const timer = setTimeout(() => {
      setWidth(progressWidth);
      
      const duration = 1000;
      const steps = 60;
      const stepTime = duration / steps;
      let step = 0;
      
      counterInterval = setInterval(() => {
        step++;
        const easeOutQuart = 1 - Math.pow(1 - step / steps, 4);
        const nextValue = targetValue * easeOutQuart;
        
        if (targetValue % 1 !== 0) {
          setCurrentValue(Number(nextValue.toFixed(2)));
        } else {
          setCurrentValue(Math.floor(nextValue));
        }
        
        if (step >= steps) {
          setCurrentValue(targetValue);
          clearInterval(counterInterval);
        }
      }, stepTime);
    }, 300);
    
    return () => {
      clearTimeout(timer);
      if (counterInterval) clearInterval(counterInterval);
    };
  }, [progressWidth, targetValue]);

  return (
    <div className="mt-4 pt-4 border-t border-white/5">
      <div className="flex justify-between items-center mb-1.5 text-xs font-mono">
        <span className="text-slate-400">{label}</span>
        <span className={highlight ? "text-indigo-400" : "text-slate-400"}>
          {currentValue}{valueSuffix}
        </span>
      </div>
      <div className="h-1.5 w-full bg-[#030514] rounded-full overflow-hidden border border-white/5">
        <div 
          className={`h-full rounded-full transition-all duration-1000 ease-out ${
            highlight ? "bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-[0_0_10px_rgba(99,102,241,0.5)]" : "bg-indigo-500/50"
          }`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export function Achievements() {
  // Separate the IKS website to give it a special banner treatment
  const iksWebsite = achievements.find((a) => a.id === "iks-website");
  const highlighted = achievements.filter((a) => a.highlight && a.id !== "iks-website");
  const rest = achievements.filter((a) => !a.highlight && a.id !== "iks-website");

  return (
    <SectionWrapper id="achievements" withDivider>
      <SectionHeading
        kicker="08 // RECOGNITION & IMPACT"
        title="Achievements & Impact"
        subtitle="Competitive programming milestones and major development impact."
      />

      {/* Special Impact Banner for IKS Website */}
      {iksWebsite && (
        <div className="mb-10 relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#111326]/60 backdrop-blur-xl p-8 sm:p-10 group">
          {/* Animated Background Gradients */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-700" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none group-hover:bg-indigo-500/20 transition-all duration-700" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  <Globe className="w-6 h-6" />
                </div>
                <Badge variant="primary" size="sm" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                  {iksWebsite.badge}
                </Badge>
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-cyan-100 mb-3">
                {iksWebsite.title}
              </h3>
              
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {iksWebsite.description} I built this platform from the ground up to serve the entire institute community, delivering a high-performance and accessible digital experience.
              </p>
            </div>
            
            {iksWebsite.link && (
              <div className="shrink-0 mt-4 md:mt-0">
                <a
                  href={iksWebsite.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400 text-cyan-400 font-bold rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:-translate-y-1"
                >
                  Visit Platform <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Featured Highlight Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        {highlighted.map((item) => {
          const IconComp = iconMap[item.icon] || Award;
          return (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-xl border border-indigo-500/30 glass-card bg-[#111326]/80 p-6 sm:p-7 hover:-translate-y-1.5 hover:scale-[1.01] transition-all duration-300 group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-indigo-500/20 transition-colors" />
              <div className="relative flex flex-col h-full">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shadow-glow-sm">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <Badge variant="primary" size="sm" mono>
                    {item.badge}
                  </Badge>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed flex-grow">
                  {item.description}
                </p>
                {item.progressLabel && (
                  <ProgressBar 
                    progressWidth={item.progressWidth} 
                    targetValue={item.targetValue} 
                    valueSuffix={item.valueSuffix} 
                    label={item.progressLabel} 
                    highlight={true} 
                  />
                )}
                {item.link && (
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      View Link <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Standard Achievements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rest.map((item) => {
          const IconComp = iconMap[item.icon] || Award;
          return (
            <div
              key={item.id}
              className="flex flex-col rounded-xl border border-white/5 bg-[#111326]/40 p-5 group hover:border-indigo-500/30 hover:-translate-y-1 hover:scale-[1.01] transition-all duration-300 backdrop-blur-md"
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-slate-800/60 border border-white/10 text-indigo-400 shrink-0 group-hover:border-indigo-500/30 transition-colors shadow-sm group-hover:shadow-glow-sm">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="text-sm font-bold text-slate-100 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
              {item.progressLabel && (
                <ProgressBar 
                  progressWidth={item.progressWidth} 
                  targetValue={item.targetValue} 
                  valueSuffix={item.valueSuffix} 
                  label={item.progressLabel} 
                  highlight={false} 
                />
              )}
              {item.link && (
                <div className="mt-3 pt-3 border-t border-white/5">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    View Link <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
