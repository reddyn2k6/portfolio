import React from "react";
import { IconRenderer } from "./IconRenderer";

export function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  href,
  target,
  rel,
  className = "",
  disabled = false,
  onClick,
  type = "button",
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg select-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/50 group relative overflow-hidden hover:scale-105 active:scale-95";

  const sizeStyles = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2.5 gap-2",
    lg: "text-base px-6 py-3.5 gap-2.5",
  };

  const variantStyles = {
    primary: "bg-indigo-500 hover:bg-indigo-400 text-white font-semibold shadow-glow-sm active:translate-y-0.5",
    secondary: "bg-background-surface/80 hover:bg-background-surfaceHover/90 text-slate-100 border border-white/10 hover:border-white/20 active:translate-y-0.5 backdrop-blur-md",
    outline: "bg-transparent hover:bg-white/5 text-slate-200 border border-white/10 hover:border-indigo-500/50 hover:text-white active:translate-y-0.5",
    ghost: "bg-transparent hover:bg-white/5 text-slate-300 hover:text-white active:translate-y-0.5",
    accent: "bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:from-indigo-400 hover:via-purple-400 hover:to-cyan-400 text-white font-semibold shadow-glow-sm active:translate-y-0.5",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? (rel || "noopener noreferrer") : rel}
        className={combinedClasses}
        onClick={onClick}
        {...props}
      >
        {iconLeft && <IconRenderer name={iconLeft} className="w-4 h-4 shrink-0" />}
        <span>{children}</span>
        {iconRight && <IconRenderer name={iconRight} className="w-4 h-4 shrink-0" />}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={combinedClasses}
      onClick={onClick}
      {...props}
    >
      {iconLeft && <IconRenderer name={iconLeft} className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {iconRight && <IconRenderer name={iconRight} className="w-4 h-4 shrink-0" />}
    </button>
  );
}
