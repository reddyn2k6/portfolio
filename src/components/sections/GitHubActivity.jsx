import React from "react";
import { GitPullRequest, GitFork, Star, GitCommit, ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "../ui/Icons";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { githubData } from "../../data/githubActivity";

export function GitHubActivity() {
  return (
    <SectionWrapper id="github" withDivider>
      <SectionHeading
        kicker="08 // OPEN SOURCE & VERSION CONTROL"
        title="GitHub Activity & Open Source"
        subtitle="Consistent development activity, maintainable codebase architecture, and public project repositories."
        rightElement={
          <Button
            href={githubData.profileUrl}
            target="_blank"
            variant="outline"
            size="sm"
            iconLeft="Github"
            iconRight="ExternalLink"
          >
            GitHub Profile
          </Button>
        }
      />

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {githubData.statsSummary.map((stat, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-[#111422]/90 border border-slate-800/80 text-center"
          >
            <span className="block text-2xl font-bold font-mono text-slate-100 mb-0.5">
              {stat.value}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Pinned Repositories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {githubData.pinnedRepos.map((repo, idx) => (
          <Card
            key={idx}
            className="flex flex-col justify-between h-full bg-[#111422]/90 border-slate-800/80 p-5 group"
          >
            <div>
              {/* Repo Name */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold font-mono text-sky-400 group-hover:text-sky-300 transition-colors flex items-center gap-2"
                >
                  <GithubIcon className="w-4 h-4 text-slate-400" />
                  <span>{repo.name}</span>
                </a>
                <Badge variant="default" size="sm">
                  Public
                </Badge>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {repo.description}
              </p>
            </div>

            {/* Footer Metadata */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: repo.langColor }}
                />
                <span>{repo.language}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400" />
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="w-3.5 h-3.5 text-slate-400" />
                  {repo.forks}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Engineering Habits Bar */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80">
        <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 flex items-center gap-2">
          <GitCommit className="w-3.5 h-3.5 text-sky-400" />
          Git & Collaboration Standards
        </h4>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-300">
          {githubData.commitHabits.map((habit, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-sky-400 font-mono font-bold">•</span>
              <span>{habit}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
