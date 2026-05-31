"use client";

import { Mail, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

const links = [
  { icon: GithubIcon, href: "https://github.com/MohammedAtaaaa", label: "GitHub" },
  { icon: Mail, href: "mailto:mhmdataa3@gmail.com", label: "Email" },
  {
    icon: LinkedinIcon,
    href: "https://linkedin.com/in/mohammed-atta",
    label: "LinkedIn",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-1 text-sm text-text-muted">
          <span>&copy; {new Date().getFullYear()} Mohammed Atta. Built with</span>
          <Heart size={14} className="text-accent fill-accent" />
        </div>

        <div className="flex items-center gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/5 transition-all"
            >
              <link.icon width={18} height={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
