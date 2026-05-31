"use client";

import { motion } from "framer-motion";
import {
  Star,
  GitFork,
  ExternalLink,
  Activity,
  Code2,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const stats = [
  { label: "Repositories", value: "10+", icon: Code2 },
  { label: "Contributions", value: "200+", icon: Activity },
  { label: "Stars Earned", value: "5+", icon: Star },
  { label: "Forks", value: "3+", icon: GitFork },
];

const repos = [
  {
    name: "Backend-API-Template",
    description:
      "A clean, production-ready ASP.NET Core Web API template with authentication, layered architecture, and best practices.",
    language: "C#",
    languageColor: "#178600",
    stars: 2,
    forks: 1,
  },
  {
    name: "ML-Model-Pipeline",
    description:
      "End-to-end machine learning pipeline for data preprocessing, model training, evaluation, and deployment.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 1,
    forks: 0,
  },
  {
    name: "Portfolio-Website",
    description:
      "Premium personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Three.js.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 1,
    forks: 0,
  },
];

const languages = [
  { name: "C#", percentage: 40, color: "#178600" },
  { name: "Python", percentage: 25, color: "#3572A5" },
  { name: "TypeScript", percentage: 20, color: "#3178c6" },
  { name: "SQL", percentage: 10, color: "#e38c00" },
  { name: "Other", percentage: 5, color: "#6B7280" },
];

export default function GitHubShowcase() {
  return (
    <section id="github" className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-secondary/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeading
          label="Open Source"
          title="GitHub Showcase"
          description="A look at my open-source contributions and projects."
        />

        {/* GitHub profile link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <a
            href="https://github.com/MohammedAtaaaa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 glass rounded-xl hover:border-accent/30 transition-all group"
          >
            <GithubIcon width={20} height={20} className="text-text-muted group-hover:text-accent transition-colors" />
            <span className="text-sm font-medium">@MohammedAtaaaa</span>
            <ExternalLink size={14} className="text-text-muted" />
          </a>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <GlassCard key={stat.label} delay={i * 0.1} className="text-center">
              <stat.icon
                size={20}
                className="text-accent mx-auto mb-2"
              />
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs text-text-muted">{stat.label}</div>
            </GlassCard>
          ))}
        </div>

        {/* Repos */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {repos.map((repo, i) => (
            <GlassCard key={repo.name} delay={i * 0.1} className="flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Code2 size={16} className="text-accent" />
                  <span className="text-sm font-semibold">{repo.name}</span>
                </div>
              </div>
              <p className="text-xs text-text-muted leading-relaxed mb-4 flex-1">
                {repo.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-text-muted">
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: repo.languageColor }}
                  />
                  {repo.language}
                </span>
                <span className="flex items-center gap-1">
                  <Star size={12} />
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork size={12} />
                  {repo.forks}
                </span>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-sm font-semibold mb-4">Top Languages</h3>
          <div className="flex h-2 rounded-full overflow-hidden mb-4">
            {languages.map((lang) => (
              <motion.div
                key={lang.name}
                initial={{ width: 0 }}
                whileInView={{ width: `${lang.percentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{ backgroundColor: lang.color }}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {languages.map((lang) => (
              <span key={lang.name} className="flex items-center gap-1.5 text-xs text-text-muted">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                {lang.name} {lang.percentage}%
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
