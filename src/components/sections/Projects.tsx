"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

type Project = {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  repo: string;
  live?: string;
  note?: string;
};

// Every line below comes from the repo's own README. No invented numbers.
const projects: Project[] = [
  {
    name: "JobRunner",
    description:
      "A miniature Hangfire for .NET. Jobs live in PostgreSQL, several workers claim them safely, failures retry with exponential backoff, and a worker that dies mid-job has its job reclaimed once the lease expires.",
    language: "C#",
    languageColor: "#178600",
    repo: "https://github.com/MohammedAtaaaa/JobRunner",
    note: "Leases, crash recovery, cron jobs, idempotent enqueue",
  },
  {
    name: "AuthApi",
    description:
      "An auth API in ASP.NET Core: short-lived JWT access tokens, refresh tokens that rotate on every use so each one works exactly once, and role-protected endpoints.",
    language: "C#",
    languageColor: "#178600",
    repo: "https://github.com/MohammedAtaaaa/AuthApi",
    note: "Refresh token rotation, PasswordHasher, admin role",
  },
  {
    name: "TasksApi",
    description:
      "A task-management REST API on ASP.NET Core minimal APIs, EF Core and SQLite, with request validation and xUnit tests that run against the real database provider.",
    language: "C#",
    languageColor: "#178600",
    repo: "https://github.com/MohammedAtaaaa/TasksApi",
    note: "Minimal APIs, validation, xUnit",
  },
  {
    name: "AI Code Reviewer",
    description:
      "A FastAPI service that reviews Python code: static analysis, a security scanner for eval/exec, hardcoded secrets and injection, a scikit-learn model that predicts quality, and five separate scores for each review.",
    language: "Python",
    languageColor: "#3572A5",
    repo: "https://github.com/MohammedAtaaaa/ai-code-reviewer",
    note: "FastAPI, scikit-learn, JWT, review history",
  },
  {
    name: "Sir El Gedda",
    description:
      "An Arabic web app that keeps grandmothers' proverbs alive: record by voice, transcribe with Whisper, auto-tag with GPT-4o, then browse by category or governorate.",
    language: "TypeScript",
    languageColor: "#3178c6",
    repo: "https://github.com/MohammedAtaaaa/sir-el-gedda",
    live: "https://sir-el-gedda.vercel.app",
    note: "Next.js, Supabase, RLS, full RTL",
  },
  {
    name: "E7sebha Masr",
    description:
      "Financial calculators for Egypt: loans, salaries, zakat and taxes, driven by a config-based calculator engine that also generates the city and bank comparison pages.",
    language: "TypeScript",
    languageColor: "#3178c6",
    repo: "https://github.com/MohammedAtaaaa/e7sebha-masr",
    live: "https://e7sebha-masr.vercel.app",
    note: "Next.js, MDX blog, programmatic SEO, PWA",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-secondary/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeading
          label="Work"
          title="Projects"
          description="Things I have built and shipped. Every card links to the code."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <GlassCard key={project.name} delay={i * 0.08} className="flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <Code2 size={16} className="text-accent shrink-0" />
                  <h3 className="text-sm font-semibold">{project.name}</h3>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] text-text-muted shrink-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: project.languageColor }}
                  />
                  {project.language}
                </span>
              </div>

              <p className="text-xs text-text-muted leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              {project.note && (
                <p className="text-[11px] font-mono text-text-muted/70 mb-4">
                  {project.note}
                </p>
              )}

              <div className="flex items-center gap-4 text-xs">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors"
                >
                  <GithubIcon width={14} height={14} />
                  Code
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors"
                  >
                    <ExternalLink size={13} />
                    Live
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mt-12"
        >
          <a
            href="https://github.com/MohammedAtaaaa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 glass rounded-xl hover:border-accent/30 transition-all group"
          >
            <GithubIcon
              width={20}
              height={20}
              className="text-text-muted group-hover:text-accent transition-colors"
            />
            <span className="text-sm font-medium">More on GitHub</span>
            <ArrowUpRight
              size={14}
              className="text-text-muted group-hover:text-accent transition-colors"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
