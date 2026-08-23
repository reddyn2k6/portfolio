import React from "react";

export function Card({
  children,
  className = "",
  hover = true,
  glow = false,
  onClick,
  as: Component = "div",
  ...props
}) {
  const baseStyles = "bg-[#11141f]/90 rounded-xl border border-slate-800/80 p-5 md:p-6 transition-all duration-300 relative overflow-hidden backdrop-blur-sm";
  const hoverStyles = hover ? "hover:border-slate-700 hover:bg-[#141824] hover:shadow-card-hover hover:-translate-y-1" : "";
  const glowStyles = glow ? "border-sky-500/30 shadow-glow-sm" : "";
  const cursorStyles = onClick ? "cursor-pointer" : "";

  return (
    <Component
      className={`${baseStyles} ${hoverStyles} ${glowStyles} ${cursorStyles} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={`flex flex-col space-y-1.5 mb-4 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
  return <h3 className={`text-lg md:text-xl font-semibold text-slate-100 tracking-tight ${className}`}>{children}</h3>;
}

export function CardDescription({ children, className = "" }) {
  return <p className={`text-sm text-slate-400 leading-relaxed ${className}`}>{children}</p>;
}

export function CardContent({ children, className = "" }) {
  return <div className={`${className}`}>{children}</div>;
}

export function CardFooter({ children, className = "" }) {
  return <div className={`mt-5 pt-4 border-t border-slate-800/60 flex items-center justify-between gap-3 ${className}`}>{children}</div>;
}
