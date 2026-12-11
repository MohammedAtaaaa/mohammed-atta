"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "blue" | "purple";
  delay?: number;
}

export default function GlassCard({
  children,
  className,
  hover = true,
  glow,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      className={cn(
        "glass rounded-2xl p-6 transition-all duration-300",
        hover && "glass-hover cursor-default",
        glow === "blue" && "glow-blue",
        glow === "purple" && "glow-purple",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
