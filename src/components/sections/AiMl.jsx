import React from "react";
import { Bot, Database, BrainCircuit, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { aiMlData } from "../../data/aiMl";

const iconPillarMap = {
  Bot: Bot,
  Database: Database,
  BrainCircuit: BrainCircuit
};

export function AiMl() {
  return (
    <SectionWrapper id="ai-ml" withDivider>
      <SectionHeading
        kicker="04 // AI, ML & AGENTIC SYSTEMS"
        title={aiMlData.headline}
        subtitle={aiMlData.subheadline}
      />

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {aiMlData.pillars.map((pillar) => {
          const IconComponent = iconPillarMap[pillar.icon] || Bot;

          return (
            <Card
              key={pillar.id}
              className="flex flex-col justify-between h-full bg-[#111422]/90 border-slate-800/80 p-6"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-100">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-5">
                  {pillar.description}
                </p>

                {/* Concepts list */}
                <div className="space-y-2 mb-6">
                  <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider block">
                    Core Concepts & Techniques
                  </span>
                  <ul className="space-y-2">
                    {pillar.concepts.map((concept, cIdx) => (
                      <li key={cIdx} className="text-xs text-slate-400 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 mt-0.5 shrink-0" />
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Badges */}
              <div className="pt-4 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {pillar.technologies.map((t, idx) => (
                    <Badge key={idx} variant="primary" size="sm" mono>
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* AI Stack Ribbon */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">
            AI Toolchain & Frameworks
          </span>
          <div className="flex flex-wrap gap-2">
            {aiMlData.stackBadges.map((badge, idx) => (
              <span
                key={idx}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="shrink-0">
          <Button
            href="#projects"
            variant="outline"
            size="sm"
            iconRight="ArrowRight"
          >
            View AI Projects
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
