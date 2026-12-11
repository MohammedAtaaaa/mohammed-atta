"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  gradient: string;
  skills: Skill[];
}

const categories: SkillCategory[] = [
  {
    title: "Backend Engineering",
    gradient: "from-accent to-blue-400",
    skills: [
      { name: "C#", level: 90 },
      { name: "ASP.NET Core", level: 88 },
      { name: "REST APIs", level: 85 },
      { name: "Entity Framework Core", level: 82 },
      { name: "SQL Server", level: 80 },
      { name: "Authentication & Authorization", level: 78 },
      { name: "Clean Architecture", level: 85 },
    ],
  },
  {
    title: "Machine Learning",
    gradient: "from-accent-secondary to-purple-400",
    skills: [
      { name: "Python", level: 85 },
      { name: "Scikit-Learn", level: 75 },
      { name: "Data Analysis", level: 78 },
      { name: "Feature Engineering", level: 72 },
      { name: "Model Evaluation", level: 70 },
    ],
  },
  {
    title: "Tools & DevOps",
    gradient: "from-emerald-500 to-teal-400",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Linux", level: 78 },
      { name: "Docker", level: 72 },
      { name: "Postman", level: 85 },
    ],
  },
];

function SkillBar({ name, level, gradient, delay }: Skill & { gradient: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-text group-hover:text-accent transition-colors">
          {name}
        </span>
        <span className="text-xs font-mono text-text-muted">{level}%</span>
      </div>
      <div className="h-1.5 bg-background-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className={`h-full bg-gradient-to-r ${gradient} rounded-full`}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeading
          label="Expertise"
          title="Skills & Technologies"
          description="The technologies and tools I work with to build modern software."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.15 }}
              className="glass rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`} />
                <h3 className="text-base font-semibold">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    gradient={category.gradient}
                    delay={catIdx * 0.1 + skillIdx * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
