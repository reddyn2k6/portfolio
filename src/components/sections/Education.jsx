import React from "react";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Badge } from "../ui/Badge";
import { educationData } from "../../data/education";

export function Education() {
  return (
    <SectionWrapper id="education" withDivider>
      <SectionHeading
        kicker="06 // ACADEMIC BACKGROUND"
        title="Education"
        subtitle="Academic foundation in Computer Science & Engineering at NIT Raipur."
      />

      <div className="relative max-w-3xl">
        {/* Timeline line */}
        <div className="absolute left-5 top-6 bottom-6 w-px bg-slate-800 hidden sm:block" />

        <div className="space-y-5">
          {educationData.map((edu, idx) => (
            <div key={edu.id} className="relative flex gap-5 sm:gap-8">
              {/* Timeline dot */}
              <div className="hidden sm:flex flex-col items-center shrink-0">
                <div
                  className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                    edu.isCurrent
                      ? "bg-sky-500/15 border-sky-500/50 text-sky-400"
                      : "bg-slate-900 border-slate-700/60 text-slate-500"
                  }`}
                >
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>

              {/* Card */}
              <div
                className={`flex-1 rounded-xl border p-5 sm:p-6 transition-colors ${
                  edu.isCurrent
                    ? "bg-[#0d1220]/90 border-sky-500/20"
                    : "bg-[#111422]/70 border-slate-800/60"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {edu.isCurrent && (
                        <Badge variant="status" size="sm" dot>
                          Current
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-100">
                      {edu.degree}
                    </h3>
                    <p
                      className={`text-sm font-semibold mt-0.5 ${
                        edu.isCurrent ? "text-sky-400" : "text-slate-300"
                      }`}
                    >
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                    <span className="text-base font-bold font-mono text-slate-100">
                      {edu.grade}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
