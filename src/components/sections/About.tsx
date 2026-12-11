"use client";

import { motion } from "framer-motion";
import { Code2, Brain, Server, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const highlights = [
  {
    icon: Server,
    title: "Backend Engineering",
    description: "Building robust, scalable server-side architectures with .NET",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Applying AI and data-driven approaches to solve real problems",
  },
  {
    icon: Code2,
    title: "Clean Architecture",
    description: "Crafting maintainable, testable, and well-structured codebases",
  },
  {
    icon: Sparkles,
    title: "Continuous Growth",
    description: "Constantly exploring modern technologies and best practices",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="About"
          title="Who I Am"
          description="A snapshot of my background and what drives me."
        />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-5 text-text-muted leading-relaxed">
              <p>
                I am a Computer Science graduate focused on backend engineering.
                My work is mostly C# and ASP.NET Core: job queues, auth flows,
                and APIs built so the failure cases are handled, not hidden.
              </p>
              <p>
                Machine learning is the other half of it. I like the problems
                where a model has to earn its place inside a real service, like
                scoring code quality behind an API rather than in a notebook.
              </p>
              <p>
                Most of what I know came from finishing things end to end, from
                the database schema to the interface someone actually uses. If
                you want to see how I think about the hard parts, start with
                JobRunner.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <GlassCard key={item.title} delay={i * 0.1}>
                <item.icon size={24} className="text-accent mb-3" />
                <h3 className="text-sm font-semibold mb-1">{item.title}</h3>
                <p className="text-xs text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
