import { useEffect } from "react";
import { X, Send, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { NavLink } from "./NavLink";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { profile } from "../../data/profile";
import { socials } from "../../data/socials";
export function MobileMenu({
  isOpen,
  onClose,
  navLinks,
  activeSection
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-[#0c0e17] border-l border-slate-800 p-6 flex flex-col justify-between shadow-2xl z-10 animate-fade-in overflow-y-auto">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span className="font-mono text-sm font-bold text-slate-200">Nihal.dev</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Status pill */}
          <div className="mb-6">
            <Badge variant="status" size="sm" dot>
              {profile.status}
            </Badge>
          </div>

          {/* Nav items */}
          <nav className="space-y-1">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <NavLink
                  key={link.href}
                  href={link.href}
                  mobile
                  active={isActive}
                  onClick={onClose}
                >
                  {link.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-slate-800/80 space-y-4">
          <div className="flex items-center gap-3">
            <Button
              href="#contact"
              variant="primary"
              size="sm"
              className="w-full"
              iconRight="Send"
              onClick={onClose}
            >
              Contact
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4 text-slate-400 pt-2">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors p-2"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors p-2"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors p-2"
              aria-label="LeetCode Profile"
            >
              <Code2 className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
