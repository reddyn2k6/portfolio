import React from "react";
import { Badge } from "./Badge";

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "left",
  rightElement,
  className = ""
}) {
  const isCenter = align === "center";

  return (
    <div className={`mb-10 md:mb-14 ${isCenter ? "text-center max-w-2xl mx-auto" : "flex flex-col md:flex-row md:items-end justify-between gap-4"} ${className}`}>
      <div className={`space-y-2.5 ${isCenter ? "" : "max-w-2xl"}`}>
        {kicker && (
          <div className={`flex items-center gap-2 ${isCenter ? "justify-center" : ""}`}>
            <Badge variant="primary" size="sm" mono>
              {kicker}
            </Badge>
          </div>
        )}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-slate-100">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm md:text-base text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {rightElement && (
        <div className="shrink-0 pt-2 md:pt-0">
          {rightElement}
        </div>
      )}
    </div>
  );
}
