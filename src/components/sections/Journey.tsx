"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Code,
  Server,
  Database,
  Globe,
  Brain,
  Cpu,
  Rocket,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const stages = [
  {
    icon: Code,
    title: "Programming Fundamentals",
    description:
      "Built a strong foundation in algorithms, data structures, and OOP with C# and Python.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Mastered ASP.NET Core, dependency injection, middleware pipelines, and layered architectures.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
  {
    icon: Database,
    title: "Database Design",
    description:
      "Designed relational schemas, wrote optimized queries, and integrated Entity Framework Core.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  {
    icon: Globe,
    title: "API Development",
    description:
      "Designed and documented RESTful APIs with authentication, versioning, and best practices.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description:
      "Explored supervised and unsupervised learning, feature engineering, and model evaluation.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
  },
  {
    icon: Cpu,
    title: "Artificial Intelligence",
    description:
      "Studied AI paradigms, natural language processing foundations, and intelligent system design.",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
  },
  {
    icon: Rocket,
    title: "Continuous Learning",
    description:
      "Staying current with cloud-native patterns, DevOps practices, and emerging AI research.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
];

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="py-24 md:py-32 relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          label="Journey"
          title="Tech Journey"
          description="The milestones that have shaped my growth as a developer."
        />

        <div ref={containerRef} className="relative">
          {/* Static line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/5 md:-translate-x-px" />
          {/* Animated line */}
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 w-px bg-gradient-to-b from-accent to-accent-secondary md:-translate-x-px origin-top"
            style={{ height: lineHeight }}
          />

          <div className="space-y-12">
            {stages.map((stage, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-background border-2 border-accent -translate-x-1.5 mt-2 z-10" />

                  {/* Content */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                      isLeft ? "md:pr-8 md:text-right" : "md:pl-8"
                    }`}
                  >
                    <div
                      className={`glass rounded-xl p-5 ${stage.border} border`}
                    >
                      <div
                        className={`inline-flex items-center gap-2 mb-3 ${
                          isLeft ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${stage.bg}`}>
                          <stage.icon size={16} className={stage.color} />
                        </div>
                        <span className="text-xs font-mono text-text-muted">
                          Stage {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold mb-2">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-text-muted leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
