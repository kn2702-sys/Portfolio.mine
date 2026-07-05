"use client";

import { motion } from "framer-motion";
import {
  Network,
  GraduationCap,
  MapPin,
  CheckCircle2,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { education, languages } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = { Network, GraduationCap };

const colorMap: Record<string, { text: string; bg: string; ring: string }> = {
  emerald: {
    text: "text-emerald-500 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    ring: "ring-emerald-500/30",
  },
  teal: {
    text: "text-teal-500 dark:text-teal-300",
    bg: "bg-teal-500/10",
    ring: "ring-teal-500/30",
  },
};

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// education"
          title={
            <>
              Academic{" "}
              <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
                foundation
              </span>
            </>
          }
          description="A networking-focused master's backed by a strong undergraduate base in computer applications."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Education cards */}
          <div className="space-y-5">
            {education.map((e, i) => {
              const Icon = iconMap[e.icon] ?? GraduationCap;
              const c = colorMap[e.color] ?? colorMap.emerald;
              return (
                <motion.div
                  key={e.degree}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur transition-colors hover:border-primary/50 sm:p-7"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <div
                      className={cn(
                        "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform group-hover:scale-110",
                        c.bg,
                        c.ring
                      )}
                    >
                      <Icon className={cn("h-7 w-7", c.text)} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {e.degree}
                        </h3>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                            c.bg,
                            c.text
                          )}
                        >
                          {e.score}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          {e.status}
                        </span>
                      </div>
                      <p className={cn("mt-1 text-sm font-medium", c.text)}>
                        {e.institution}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 text-primary" />
                          {e.location}
                        </span>
                      </div>

                      {/* Relevant coursework */}
                      {"coursework" in e && e.coursework && (
                        <div className="mt-4">
                          <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            <BookOpen className="h-3 w-3 text-primary" />
                            Relevant Coursework
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {e.coursework.map((cw) => (
                              <span
                                key={cw}
                                className="rounded border border-border/70 bg-background/40 px-2 py-0.5 text-[11px] text-foreground/75"
                              >
                                {cw}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur sm:p-7"
          >
            <div className="mb-5 flex items-center gap-2">
              <h3 className="text-lg font-semibold">Languages</h3>
              <span className="font-mono text-[11px] text-muted-foreground">
                {"// spoken"}
              </span>
            </div>
            <div className="space-y-5">
              {languages.map((l, i) => (
                <motion.div
                  key={l.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{l.name}</span>
                    <span className="font-mono text-xs text-primary">{l.level}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-teal-400"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 border-t border-border/60 pt-4">
              <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
                <span className="text-primary">$</span> education --status
                <br />
                <span className="text-foreground/80">MCA completed</span> ·
                specialized in networking, security &amp; cloud infrastructure.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
