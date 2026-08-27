import React from "react";
import { ExternalLink, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { GithubIcon } from "../ui/Icons";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { projects, projectCategories } from "../../data/projects";
import { useState } from "react";

function ProjectCard({ project, isFeatured }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`glass-card rounded-xl flex flex-col ${
        isFeatured
          ? "border-indigo-500/30 bg-background-surfaceHover lg:col-span-3 shadow-glow-sm"
          : "border-white/5 bg-background-surface/60 hover:border-indigo-500/30"
      }`}
    >
      <div className={`p-6 flex flex-col flex-1 ${isFeatured ? "sm:p-8" : ""}`}>
        {/* Header badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge variant="primary" size="sm" mono>
            {project.category}
          </Badge>
          {isFeatured && (
            <Badge variant="emerald" size="sm">
              ✦ Featured
            </Badge>
          )}
          <div className="flex items-center gap-1.5 ml-auto">
            <Calendar className="w-3 h-3 text-slate-500" />
            <span className="text-[11px] font-mono text-slate-500">{project.date}</span>
          </div>
        </div>

        {/* Title */}
        <h3
          className={`font-bold text-slate-100 mb-3 leading-snug ${
            isFeatured ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
          }`}
        >
          {project.title}
        </h3>

        {/* Main Description */}
        <p className="text-sm text-slate-400 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* AI Pipeline / Additional detail toggle */}
        {project.aiPipeline && (
          <div className="mb-4">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 transition-colors mb-2"
            >
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              {isFeatured ? "AI Pipeline Details" : "Additional Details"}
            </button>
            {expanded && (
              <div className="p-3.5 rounded-lg bg-slate-950/60 border border-slate-800/60 text-xs text-slate-300 leading-relaxed">
                {project.aiPipeline}
              </div>
            )}
          </div>
        )}

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mt-auto mb-5">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/70 text-slate-300 border border-slate-700/50"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/60">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-white border border-slate-700/60 hover:border-slate-600 bg-slate-800/50 px-3 py-1.5 rounded-lg transition-colors font-medium"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub
            </a>
          ) : (
            <span className="flex items-center gap-2 text-xs text-slate-600 border border-slate-800/40 bg-slate-900/30 px-3 py-1.5 rounded-lg cursor-not-allowed font-mono">
              <GithubIcon className="w-4 h-4" />
              GitHub (TBA)
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-sky-400 hover:text-sky-300 border border-sky-500/30 hover:border-sky-400/50 bg-sky-500/8 px-3 py-1.5 rounded-lg transition-colors font-medium"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          ) : (
            <span className="flex items-center gap-2 text-xs text-slate-600 border border-slate-800/40 bg-slate-900/30 px-3 py-1.5 rounded-lg cursor-not-allowed font-mono">
              <ExternalLink className="w-3.5 h-3.5" />
              Live (TBA)
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const filteredRest =
    activeCategory === "All"
      ? rest
      : rest.filter((p) => p.category === activeCategory);

  return (
    <SectionWrapper id="projects" withDivider>
      <SectionHeading
        kicker="03 // PROJECTS"
        title="Projects"
        subtitle="Full-stack and AI systems built using resume-verified technologies."
      />

      {/* Featured Project */}
      {featured && (
        <div className="mb-8">
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">
            ✦ Featured Project
          </div>
          <ProjectCard project={featured} isFeatured />
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {projectCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-sky-500 text-slate-950 font-semibold shadow-sm"
                : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700/80 border border-slate-700/60"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Other Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredRest.map((project) => (
          <ProjectCard key={project.id} project={project} isFeatured={false} />
        ))}
      </div>
    </SectionWrapper>
  );
}
