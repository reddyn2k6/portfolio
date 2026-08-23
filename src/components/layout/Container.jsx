import React from "react";

export function Container({ children, className = "", size = "default" }) {
  const sizeMap = {
    narrow: "max-w-4xl",
    default: "max-w-6xl",
    wide: "max-w-7xl",
    full: "max-w-full"
  };

  return (
    <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${sizeMap[size] || sizeMap.default} ${className}`}>
      {children}
    </div>
  );
}
