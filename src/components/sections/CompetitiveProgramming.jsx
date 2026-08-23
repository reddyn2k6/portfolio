import React from "react";
import { Code2, Trophy, Flame, ExternalLink, Zap, CheckCircle2 } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { competitiveData } from "../../data/competitiveProgramming";

export function CompetitiveProgramming() {
  return (
    <SectionWrapper id="competitive" withDivider>
      <SectionHeading
        kicker="06 // ALGORITHMIC RIGOR"
        title="Competitive Programming & Problem Solving"
        subtitle={competitiveData.summary}
      />

      {/* Platform Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {competitiveData.platforms.map((platform) => (
          <Card
            key={platform.id}
            className="flex flex-col justify-between h-full bg-[#111422]/90 border-slate-800/80 p-6 group"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-100">{platform.name}</h3>
                    <span className="text-xs font-mono text-slate-400">@{platform.handle}</span>
                  </div>
                </div>

                <Badge variant="primary" size="sm" mono>
                  {platform.solvedCount}
                </Badge>
              </div>

              {/* Rating / Standing */}
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800/80 mb-4">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                  Standing / Rating
                </div>
                <div className="text-sm font-bold text-sky-300">
                  {platform.rating}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {platform.badge}
                </div>
              </div>

              {/* Specific Stats */}
              {platform.stats && (
                <div className="flex items-center gap-2 mb-4">
                  {platform.stats.map((st, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex-1 text-center py-1.5 px-2 rounded bg-slate-950/60 border border-slate-800"
                    >
                      <span className="block text-[10px] text-slate-400 font-mono">
                        {st.label}
                      </span>
                      <span className="block text-xs font-bold text-slate-200">
                        {st.count}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {platform.highlights}
              </p>
            </div>

            {/* Profile Link */}
            <div className="pt-3 border-t border-slate-800/80">
              <Button
                href={platform.profileUrl}
                target="_blank"
                variant="outline"
                size="sm"
                className="w-full"
                iconRight="ExternalLink"
              >
                View {platform.name} Profile
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Core Algorithmic Domains */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-4 font-mono flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          Mastered Algorithmic Paradigms
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {competitiveData.coreTopics.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-200">
                  {item.topic}
                </span>
                <Badge variant="cyan" size="sm" mono>
                  {item.level}
                </Badge>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
