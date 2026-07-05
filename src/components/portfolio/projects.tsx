"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  HeartPulse,
  Briefcase,
  Network,
  Github,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { projects } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  HeartPulse,
  Briefcase,
  Network,
};

const colorMap: Record<string, { text: string; bg: string; ring: string; glow: string }> = {
  emerald: {
    text: "text-emerald-500 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    ring: "ring-emerald-500/30",
    glow: "from-emerald-500/20",
  },
  teal: {
    text: "text-teal-500 dark:text-teal-300",
    bg: "bg-teal-500/10",
    ring: "ring-teal-500/30",
    glow: "from-teal-500/20",
  },
};

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// projects"
          title={
            <>
              Things I&apos;ve{" "}
              <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
                built
              </span>
            </>
          }
          description="Full-stack & AI projects where security, automation and modern web tooling meet — built during my MCA."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const Icon = iconMap[p.icon] ?? Briefcase;
            const c = colorMap[p.color] ?? colorMap.emerald;
            return (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/60 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Top glow */}
                <div
                  className={cn(
                    "pointer-events-none absolute -top-12 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-gradient-to-b to-transparent opacity-0 blur-2xl transition-opacity group-hover:opacity-100",
                    c.glow
                  )}
                />

                {/* Header */}
                <div className="relative flex items-start justify-between p-5 pb-0">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-transform group-hover:scale-110",
                      c.bg,
                      c.ring
                    )}
                  >
                    <Icon className={cn("h-6 w-6", c.text)} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-border/70 bg-background/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {p.year}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
                  </div>
                  <p className={cn("font-mono text-xs", c.text)}>{p.type}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-1.5">
                    {p.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-foreground/75"
                      >
                        <span className={cn("mt-1 h-1 w-1 shrink-0 rounded-full", c.text.replace("text-", "bg-"))} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-border/70 bg-background/40 px-2 py-0.5 text-[11px] text-foreground/70"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Footer link */}
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center justify-between border-t border-border/60 pt-3 text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Github className="h-3.5 w-3.5" />
                      View on GitHub
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
