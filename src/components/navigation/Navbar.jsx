import React, { useState } from "react";
import { Menu, ArrowUpRight, FileText } from "lucide-react";
import { Container } from "../layout/Container";
import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";
import { Button } from "../ui/Button";
import { useScrollPosition } from "../../hooks/useScrollPosition";
import { useActiveSection } from "../../hooks/useActiveSection";
import { navLinks } from "../../data/navigation";
import { profile } from "../../data/profile";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isScrolled } = useScrollPosition();
  
  const sectionIds = navLinks.map(link => link.href.replace("#", ""));
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#090a0f]/85 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20 py-2"
            : "bg-transparent py-4"
        }`}
      >
        <Container size="wide">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <a
              href="#"
              className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg shrink-0"
              aria-label="Back to top"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center text-sky-400 font-mono font-bold text-sm group-hover:border-sky-500/50 group-hover:shadow-glow-sm transition-all">
                NR
              </div>
              <div className="flex flex-col hidden sm:flex">
                <span className="text-sm font-bold tracking-tight text-slate-100 group-hover:text-sky-300 transition-colors">
                  {profile.name}
                </span>
                <span className="text-[10px] font-mono text-slate-400 tracking-wider">
                  {profile.role.toLowerCase()}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex flex-1 items-center justify-center overflow-hidden">
              <div className="flex items-center space-x-0.5 xl:space-x-1 bg-[#121520]/80 border border-slate-800/80 px-2 py-1.5 rounded-full shadow-inner overflow-hidden">
                {navLinks.map((link) => {
                  const sectionId = link.href.replace("#", "");
                  const isActive = activeSection === sectionId;
                  
                  // Ensure AI / ML doesn't wrap by adding a span with whitespace-nowrap
                  const label = link.label === "AI / ML" ? (
                    <span className="whitespace-nowrap">{link.label}</span>
                  ) : link.label;

                  return (
                    <NavLink
                      key={link.href}
                      href={link.href}
                      active={isActive}
                    >
                      {label}
                    </NavLink>
                  );
                })}
              </div>
            </nav>

            {/* Desktop Action CTAs */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs xl:text-sm px-2 xl:px-3 py-1.5 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-colors font-medium"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Resume
                </a>
              ) : null}

              <Button
                href="#contact"
                variant="primary"
                size="sm"
                iconRight="ArrowUpRight"
                className="text-xs xl:text-sm px-3 xl:px-4"
              >
                Contact
              </Button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center gap-2 lg:hidden shrink-0">
              <Button
                href="#contact"
                variant="primary"
                size="sm"
                className="text-xs px-3"
              >
                Contact
              </Button>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 transition-colors focus:outline-none"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Slide-out Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
        activeSection={activeSection}
      />
    </>
  );
}
