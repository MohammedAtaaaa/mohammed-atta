"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Send, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const socials = [
  {
    icon: GithubIcon,
    label: "GitHub",
    href: "https://github.com/MohammedAtaaaa",
    handle: "@MohammedAtaaaa",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:mhmdataa3@gmail.com",
    handle: "mhmdataa3@gmail.com",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://linkedin.com/in/mohammed-atta",
    handle: "Mohammed Atta",
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
 const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${formState.name}`);
    const body = encodeURIComponent(
      `${formState.message}\n\nFrom: ${formState.name} (${formState.email})`
    );
    window.location.href = `mailto:mhmdataa3@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeading
          label="Contact"
          title="Get in Touch"
          description="Have a question or want to collaborate? I'd love to hear from you."
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Social links */}
          <div className="space-y-4">
            {socials.map((social, i) => (
              <GlassCard key={social.label} delay={i * 0.1}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-accent/10">
                      <social.icon width={18} height={18} className="text-accent" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{social.label}</div>
                      <div className="text-xs text-text-muted">
                        {social.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-text-muted group-hover:text-accent transition-colors"
                  />
                </a>
              </GlassCard>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-accent-secondary/10 border border-accent/10"
            >
              <p className="text-sm text-text-muted leading-relaxed">
                I am open to junior backend roles, freelance projects, and
                collaborations. Let&apos;s build something great together.
              </p>
            </motion.div>
          </div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 md:p-8 space-y-5"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium text-text-muted mb-2 uppercase tracking-wider"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-background/50 border border-white/5 rounded-xl text-sm text-text placeholder-text-muted/50 focus:outline-none focus:border-accent/40 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-text-muted mb-2 uppercase tracking-wider"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-background/50 border border-white/5 rounded-xl text-sm text-text placeholder-text-muted/50 focus:outline-none focus:border-accent/40 transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-medium text-text-muted mb-2 uppercase tracking-wider"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                className="w-full px-4 py-3 bg-background/50 border border-white/5 rounded-xl text-sm text-text placeholder-text-muted/50 focus:outline-none focus:border-accent/40 transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-secondary text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Send size={16} />
              Send Message
            </button>
            <p className="text-[11px] text-text-muted text-center pt-1">
              This opens your email app with the message ready to send. If
              nothing opens, email mhmdataa3@gmail.com directly.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
