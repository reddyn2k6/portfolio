import React from "react";
import { Navbar } from "../navigation/Navbar";
import { Footer } from "../sections/Footer";

export function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#090a0f] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
