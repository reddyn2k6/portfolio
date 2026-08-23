import React from "react";
import { Layout } from "../components/layout/Layout";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Skills } from "../components/sections/Skills";
import { Projects } from "../components/sections/Projects";
import { Education } from "../components/sections/Education";
import { Leadership } from "../components/sections/Leadership";
import { Achievements } from "../components/sections/Achievements";
import { Contact } from "../components/sections/Contact";

// Sections removed because they contained hallucinated content not present in the resume:
// AiMl, Experience, CompetitiveProgramming, GitHubActivity, Resume
// These can be re-added when the user provides real content.

export function HomePage() {
  return (
    <Layout>
      {/* 01. Hero */}
      <Hero />

      {/* 02. About */}
      <About />

      {/* 03. Skills */}
      <Skills />

      {/* 04. Featured Projects */}
      <Projects />

      {/* 05. Education */}
      <Education />

      {/* 06. Leadership */}
      <Leadership />

      {/* 07. Achievements */}
      <Achievements />

      {/* 08. Contact */}
      <Contact />
    </Layout>
  );
}
