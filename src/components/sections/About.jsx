import React from "react";
import { Layers, Bot, Code2, CheckCircle2, ArrowRight } from "lucide-react";
import { SectionWrapper } from "../layout/SectionWrapper";
import { SectionHeading } from "../ui/SectionHeading";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { profile } from "../../data/profile";

const pillars = [
  {
    icon: Layers,
    title: "Full-Stack Development",
    desc: "Building responsive frontends with React.js and secure backends with Node.js, Express.js, and MongoDB.",
  },
  {
    icon: Bot,
    title: "AI / LLM Systems",
    desc: "Implementing RAG pipelines, LLM integrations, and AI evaluation systems using LangChain and Hugging Face.",
  },
  {
    icon: Code2,
    title: "Data Structures & Algorithms",
    desc: "Active problem solver with 900+ questions solved across competitive programming platforms.",
  },
];

export function About() {
  return (
    <SectionWrapper id="about" withDivider>
      <SectionHeading
        kicker="01 // ABOUT"
        title="Building practical software with engineering precision."
        subtitle="A brief introduction grounded in what I actually build."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Bio */}
        <div className="lg:col-span-7 space-y-5 text-slate-300 leading-relaxed">
          {profile.bio.map((paragraph, idx) => (
            <p key={idx} className="text-base text-slate-300">
              {paragraph}
            </p>
          ))}

          <div className="pt-4 border-t border-slate-800/80">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-3 font-mono">
              What I Focus On
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-200">Full-Stack Engineering:</strong>{" "}
                  MERN stack, REST APIs, role-based authentication, real-time systems.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-200">AI Integration:</strong>{" "}
                  RAG pipelines, LLM-based evaluation systems, semantic search with Pinecone.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <span>
                  <strong className="text-slate-200">Problem Solving:</strong>{" "}
                  900+ problems solved; LeetCode peak rating of 1820.
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-2">
            <Button href="#projects" variant="outline" size="sm" iconRight="ArrowRight">
              View Projects
            </Button>
          </div>
        </div>

        {/* Pillar Cards */}
        <div className="lg:col-span-5 space-y-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Card key={idx} className="p-5 border-slate-800/80 bg-[#111422]/70">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-slate-100 mb-1">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
