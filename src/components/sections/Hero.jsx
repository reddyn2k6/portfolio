import React from "react";
import { ArrowRight, Terminal, Mail, Check, Copy, Code2, Database, LayoutTemplate, Cpu } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { SectionWrapper } from "../layout/SectionWrapper";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { useClipboard } from "../../hooks/useClipboard";
import { Toast } from "../ui/Toast";
import { profile } from "../../data/profile";
import { socials } from "../../data/socials";
import profilePhoto from "../../assets/profile-photo.png";

const ProfilePhoto = () => (
  <div className="relative w-full max-w-sm sm:max-w-md mx-auto lg:max-w-md flex items-center justify-center lg:ml-auto group">
    {/* Animated Subtle Background Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-purple-500/30 transition-colors duration-700" />
    
    {/* Photo Container */}
    <div className="relative w-[90%] sm:w-full rounded-2xl glass-panel p-2 shadow-glow-sm z-10 transition-transform duration-500 group-hover:scale-[1.02]">
      <div className="rounded-xl overflow-hidden border border-white/5 bg-surface">
        <img
          src={profilePhoto}
          alt="Nihal Reddy Vanga"
          className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>
    </div>
  </div>
);

export function Hero() {
  const { copied, copy } = useClipboard();

  return (
    <SectionWrapper id="hero" noPadding className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden">
      {/* Ambient background subtle grid highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#030514]/0 to-transparent -z-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 animate-fade-in">
        
        {/* Left Column (Text) */}
        <div className="lg:col-span-7 flex flex-col order-1 lg:order-1 pt-8 lg:pt-0">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 mb-6">
            <Badge variant="status" size="md" dot dotColor="bg-emerald-400">
              {profile.status}
            </Badge>
            <span className="hidden sm:inline text-xs text-slate-400 font-mono">
              {profile.location}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-100 mb-5 leading-[1.15]">
            Hello, I'm <br className="hidden sm:block lg:hidden" />
            <span className="text-white">Nihal Reddy </span>
            <span className="text-gradient">Vanga.</span>
          </h1>

          {/* Subheading */}
          <div className="flex flex-wrap items-center gap-3 text-base sm:text-lg lg:text-xl font-medium text-slate-300 mb-5">
            <span>Software Developer</span>
            <span className="text-slate-600">•</span>
            <span>Full-Stack</span>
            <span className="text-slate-600">•</span>
            <span className="text-indigo-400 font-mono text-sm sm:text-base">AI / ML</span>
          </div>

          {/* Bio */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-400 max-w-2xl leading-relaxed mb-10">
            Software developer focused on building scalable full-stack applications, intelligent AI systems, and production-ready software.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12">
            <Button
              href="#projects"
              variant="primary"
              size="lg"
              iconRight="ArrowRight"
              className="w-full sm:w-auto"
            >
              View Projects
            </Button>

            <Button
              href="#contact"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto flex-1 sm:flex-none justify-center"
            >
              Get In Touch
            </Button>

            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex-1 sm:flex-none justify-center flex items-center gap-2 text-sm text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 px-4 py-2.5 rounded-lg transition-colors font-medium"
              >
                <Terminal className="w-4 h-4" />
                View Resume
              </a>
            ) : (
              <span
                className="w-full sm:w-auto flex-1 sm:flex-none justify-center flex items-center gap-2 text-sm text-slate-600 border border-slate-800 px-4 py-2.5 rounded-lg font-mono cursor-not-allowed"
                title="Resume link coming soon"
              >
                <Terminal className="w-4 h-4" />
                Resume (soon)
              </span>
            )}
          </div>

          {/* Social / Email Bar */}
          <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-800/60 text-sm text-slate-400">
            <div className="flex items-center gap-4 mr-auto">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 flex items-center gap-2 transition-all duration-300 p-2 -ml-2 hover:scale-110 hover:-translate-y-1"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 flex items-center gap-2 transition-all duration-300 p-2 hover:scale-110 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href={socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 flex items-center gap-2 transition-all duration-300 p-2 hover:scale-110 hover:-translate-y-1"
                aria-label="LeetCode"
              >
                <Code2 className="w-5 h-5" />
                <span className="sr-only">LeetCode</span>
              </a>
            </div>

            <button
              onClick={() => copy(profile.email)}
              className="flex items-center gap-2 text-xs font-mono bg-[#111326]/50 hover:bg-[#1a1d36] border border-white/5 hover:border-white/10 text-slate-300 hover:text-white px-3 py-2 rounded-lg transition-all duration-300 cursor-pointer w-full sm:w-auto justify-center backdrop-blur-sm hover:scale-105 active:scale-95"
              title="Copy email address"
            >
              <Mail className="w-4 h-4 text-indigo-400" />
              <span>{profile.email}</span>
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-slate-500" />
              )}
            </button>
          </div>
        </div>

        {/* Right Column (Visual) */}
        <div className="lg:col-span-5 order-2 lg:order-2 mt-8 lg:mt-0">
          <ProfilePhoto />
        </div>

      </div>

      <Toast
        show={copied}
        message="Email copied to clipboard!"
      />
    </SectionWrapper>
  );
}
