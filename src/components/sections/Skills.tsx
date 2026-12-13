"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

interface SkillCategory {
  title: string;
  gradient: string;
  items: string[];
}

const categories: SkillCategory[] = [
  {
    title: "Backend Engineering",
    gradient: "from-accent to-blue-400",
    items: [
      "C#",
      "ASP.NET Core",
      "REST APIs",
      "Entity Framework Core",
      "SQL Server",
      "Authentication & Authorization",
      "Clean Architecture",
    ],
  },
  {
    title: "Machine Learning",
    gradient: "from-accent-secondary to-purple-400",
    items: [
      "Python",
      "Scikit-Learn",
      "Data Analysis",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  {
    title: "Tools & DevOps",
    gradient: "from-emerald-500 to-teal-400",
    items: ["Git & GitHub", "Linux", "Docker", "Postman"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeading
          label="Expertise"
          title="Skills & Technologies"
          description="The technologies and tools I work with, grouped by area."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.15 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`}
                />
                <h3 className="text-base font-semibold">{category.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
