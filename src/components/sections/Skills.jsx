import React from "react";
import { Code2, Layers, Cpu, Terminal, BookOpen } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { skillCategories } from "../../data/skills";

const iconMap = {
  Code2,
  Layers,
  Cpu,
  Terminal,
  BookOpen,
};

// Subtle accent colors per category
const accentMap = {
  languages: "sky",
  "frontend-backend": "emerald",
  "ai-llms": "purple",
  "developer-tools": "amber",
  "core-cs": "rose",
};

const accentClass = {
  sky: "border-sky-500/20 text-sky-400 bg-sky-500/10",
  emerald: "border-emerald-500/20 text-emerald-400 bg-emerald-500/10",
  purple: "border-purple-500/20 text-purple-400 bg-purple-500/10",
  amber: "border-amber-500/20 text-amber-400 bg-amber-500/10",
  rose: "border-rose-500/20 text-rose-400 bg-rose-500/10",
};

const badgeAccent = {
  sky: "text-sky-300 bg-sky-500/8 border-sky-500/20",
  emerald: "text-emerald-300 bg-emerald-500/8 border-emerald-500/20",
  purple: "text-purple-300 bg-purple-500/8 border-purple-500/20",
  amber: "text-amber-300 bg-amber-500/8 border-amber-500/20",
  rose: "text-rose-300 bg-rose-500/8 border-rose-500/20",
};

export function Skills() {
  return (
    <SectionWrapper id="skills" withDivider>
      <SectionHeading
        kicker="02 // TECHNICAL SKILLS"
        title="Skills & Technologies"
        subtitle="Core tools and technologies used in my projects, drawn directly from my resume."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillCategories.map((category) => {
          const IconComp = iconMap[category.icon] || Code2;
          const accent = accentMap[category.id] || "sky";

          return (
            <div
              key={category.id}
              className="rounded-xl border border-slate-800/60 bg-[#111422]/80 p-5 hover:border-slate-700/80 transition-colors"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`p-2 rounded-lg border ${accentClass[accent]}`}
                >
                  <IconComp className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-100">
                  {category.title}
                </h3>
              </div>

              {/* Skill badges – clean, no proficiency bars */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className={`text-xs font-mono px-2.5 py-1 rounded-md border transition-colors ${badgeAccent[accent]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
