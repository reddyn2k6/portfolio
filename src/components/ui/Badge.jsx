import React from "react";
import { IconRenderer } from "./IconRenderer";

export function Badge({
  children,
  variant = "default",
  size = "md",
  icon,
  className = "",
  mono = false,
  dot = false,
  dotColor = "bg-sky-400"
}) {
  const baseStyles = "inline-flex items-center font-medium rounded-md transition-colors select-none";

  const sizeStyles = {
    sm: "text-[11px] px-2 py-0.5 gap-1",
    md: "text-xs px-2.5 py-1 gap-1.5",
    lg: "text-sm px-3 py-1.5 gap-2",
  };

  const variantStyles = {
    default: "bg-[#111326]/80 text-slate-300 border border-white/10 backdrop-blur-sm",
    primary: "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 backdrop-blur-sm",
    cyan: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 backdrop-blur-sm",
    emerald: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 backdrop-blur-sm",
    amber: "bg-amber-500/10 text-amber-300 border border-amber-500/20 backdrop-blur-sm",
    rose: "bg-rose-500/10 text-rose-300 border border-rose-500/20 backdrop-blur-sm",
    indigo: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 backdrop-blur-sm",
    outline: "bg-transparent text-slate-400 border border-white/10 hover:border-white/20 hover:text-slate-200 backdrop-blur-sm",
    status: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 backdrop-blur-sm",
  };

  const fontStyle = mono ? "font-mono" : "";

  return (
    <span className={`${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.default} ${fontStyle} ${className}`}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor} shrink-0 animate-pulse`} />
      )}
      {icon && <IconRenderer name={icon} className="w-3.5 h-3.5 shrink-0" />}
      <span>{children}</span>
    </span>
  );
}
