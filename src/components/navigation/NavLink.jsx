import React from "react";

export function NavLink({
  href,
  children,
  active = false,
  onClick,
  mobile = false,
  className = ""
}) {
  if (mobile) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium transition-all ${
          active
            ? "text-sky-400 bg-sky-500/10 border-l-2 border-sky-400"
            : "text-slate-300 hover:text-white hover:bg-slate-800/60"
        } ${className}`}
      >
        <span>{children}</span>
        {active && <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />}
      </a>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      className={`relative px-3 py-1.5 text-xs lg:text-sm font-medium transition-colors rounded-md ${
        active
          ? "text-sky-400 font-semibold"
          : "text-slate-300 hover:text-white hover:bg-slate-800/50"
      } ${className}`}
    >
      {children}
      {active && (
        <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full" />
      )}
    </a>
  );
}
