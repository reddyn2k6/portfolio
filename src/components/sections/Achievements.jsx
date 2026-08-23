import React from "react";
import { TrendingUp, CheckCircle2, Star, Award } from "lucide-react";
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

export function Achievements() {
  const highlighted = achievements.filter((a) => a.highlight);
  const rest = achievements.filter((a) => !a.highlight);

  return (
    <SectionWrapper id="achievements" withDivider>
      <SectionHeading
        kicker="08 // RECOGNITION"
        title="Achievements"
        subtitle="Competitive programming milestones and academic recognitions."
      />

      {/* Featured Highlight Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        {highlighted.map((item) => {
          const IconComp = iconMap[item.icon] || Award;
          return (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-xl border border-sky-500/20 bg-[#0d1220]/90 p-6 sm:p-7"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="relative">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <Badge variant="primary" size="sm" mono>
                    {item.badge}
                  </Badge>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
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
              className="flex items-start gap-4 rounded-xl border border-slate-800/60 bg-[#111422]/70 p-5 group hover:border-slate-700/80 transition-colors"
            >
              <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 text-sky-400 shrink-0 group-hover:border-sky-500/30 transition-colors">
                <IconComp className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="text-sm font-bold text-slate-100 leading-snug">
                    {item.title}
                  </h3>
                  <Badge variant="default" size="sm" mono className="shrink-0">
                    {item.badge}
                  </Badge>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
