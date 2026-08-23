import React from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowUpRight } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { experiences } from "../../data/experience";

export function Experience() {
  return (
    <SectionWrapper id="experience" withDivider>
      <SectionHeading
        kicker="05 // WORK & RESEARCH TIMELINE"
        title="Experience & Engineering Roles"
        subtitle="Track record of engineering robust web services, implementing AI agent pipelines, and contributing to development teams."
      />

      <div className="relative border-l border-slate-800 ml-4 md:ml-6 space-y-10">
        {experiences.map((exp, idx) => (
          <div key={exp.id} className="relative pl-6 md:pl-8 group">
            {/* Timeline Node Icon */}
            <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center text-sky-400 group-hover:border-sky-400 group-hover:shadow-glow-sm transition-all">
              <Briefcase className="w-3.5 h-3.5" />
            </div>

            {/* Experience Card */}
            <Card className="bg-[#111422]/90 border-slate-800/80 p-6">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400 mt-0.5">
                    <span className="font-medium text-slate-200">{exp.company}</span>
                    <span>•</span>
                    <Badge variant="default" size="sm">
                      {exp.type}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                {exp.description}
              </p>

              {/* Achievements / Highlights */}
              <div className="space-y-2 mb-5">
                <span className="text-[11px] font-mono uppercase text-slate-400 tracking-wider block">
                  Key Deliverables & Impact
                </span>
                <ul className="space-y-2">
                  {exp.achievements.map((item, aIdx) => (
                    <li key={aIdx} className="text-xs sm:text-sm text-slate-400 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech, tIdx) => (
                  <Badge key={tIdx} variant="default" size="sm" mono>
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
