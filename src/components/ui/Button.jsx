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
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg select-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50";

  const sizeStyles = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2.5 gap-2",
    lg: "text-base px-6 py-3.5 gap-2.5",
  };

  const variantStyles = {
    primary: "bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold shadow-sm hover:shadow-sky-500/20 active:translate-y-0.5",
    secondary: "bg-slate-800/80 hover:bg-slate-700/80 text-slate-100 border border-slate-700/60 hover:border-slate-600 active:translate-y-0.5",
    outline: "bg-transparent hover:bg-slate-800/40 text-slate-200 border border-slate-700 hover:border-sky-500/50 hover:text-white active:translate-y-0.5",
    ghost: "bg-transparent hover:bg-slate-800/60 text-slate-300 hover:text-white active:translate-y-0.5",
    accent: "bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-slate-950 font-semibold shadow-md active:translate-y-0.5",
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
