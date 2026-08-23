import React from "react";
import { Container } from "./Container";

export function SectionWrapper({
  id,
  children,
  className = "",
  containerSize = "default",
  noPadding = false,
  withDivider = false
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 ${noPadding ? "" : "py-16 md:py-24"} ${className}`}
    >
      {withDivider && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        </div>
      )}
      <Container size={containerSize}>
        {children}
      </Container>
    </section>
  );
}
