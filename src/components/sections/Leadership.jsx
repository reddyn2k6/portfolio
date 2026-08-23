import React from "react";
import { Users } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Badge } from "../ui/Badge";
import { leadershipRoles } from "../../data/leadership";

export function Leadership() {
  return (
    <SectionWrapper id="leadership" withDivider>
      <SectionHeading
        kicker="07 // POSITIONS OF RESPONSIBILITY"
        title="Leadership"
        subtitle="Committee roles at NIT Raipur."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
        {leadershipRoles.map((role) => (
          <div
            key={role.id}
            className="flex items-start gap-4 rounded-xl border border-slate-800/60 bg-[#111422]/80 p-5 sm:p-6 hover:border-slate-700/80 transition-colors group"
          >
            <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0 group-hover:border-sky-500/40 transition-colors">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <h3 className="text-sm font-bold text-slate-100">{role.role}</h3>
                {role.isCurrent && (
                  <Badge variant="status" size="sm" dot>
                    Current
                  </Badge>
                )}
              </div>
              <p className="text-sm font-semibold text-sky-400 mb-0.5">
                {role.organization}
              </p>
              <p className="text-xs text-slate-400">{role.institution}</p>
              <p className="text-xs font-mono text-slate-500 mt-2">{role.period}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
