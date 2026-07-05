"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, ExternalLink, ChevronRight } from "lucide-react";
import { experiences } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const colorMap: Record<string, { dot: string; ring: string; text: string; bg: string }> = {
  emerald: {
    dot: "bg-emerald-500",
    ring: "ring-emerald-500/40",
    text: "text-emerald-500 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  teal: {
    dot: "bg-teal-500",
    ring: "ring-teal-500/40",
    text: "text-teal-500 dark:text-teal-300",
    bg: "bg-teal-500/10",
  },
};

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// experience"
          title={
            <>
              Industry{" "}
              <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
                internships
              </span>
            </>
          }
          description="Five back-to-back internships with the leading names in cybersecurity & cloud — building real, policy-grade security experience."
        />

        <div className="relative mt-14">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent sm:left-1/2" />

          <div className="space-y-8">
            {experiences.map((exp, i) => {
              const c = colorMap[exp.color] ?? colorMap.emerald;
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={`${exp.company}-${exp.period}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={cn(
                    "relative pl-12 sm:pl-0",
                    "sm:grid sm:grid-cols-2 sm:gap-8"
                  )}
                >
                  {/* Node */}
                  <span
                    className={cn(
                      "absolute left-4 top-6 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full ring-4 ring-background sm:left-1/2",
                      c.dot
                    )}
                  >
                    <span className={cn("absolute h-3 w-3 animate-ping rounded-full opacity-60", c.dot)} />
                  </span>

                  {/* Spacer for alternating layout on desktop */}
                  {!isLeft && <div className="hidden sm:block" />}

                  {/* Card */}
                  <div
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-5 backdrop-blur transition-all hover:border-primary/50 hover:bg-card/80 sm:p-6",
                      isLeft ? "sm:col-start-1" : "sm:col-start-2"
                    )}
                  >
                    {/* corner glow */}
                    <div
                      className={cn(
                        "absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-100",
                        c.bg
                      )}
                    />

                    <div className="relative flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-bold ring-1",
                            c.bg,
                            c.ring,
                            c.text
                          )}
                        >
                          {exp.logo}
                        </div>
                        <div>
                          <h3 className="text-base font-semibold leading-tight text-foreground sm:text-lg">
                            {exp.role}
                          </h3>
                          <p className={cn("mt-0.5 text-sm font-medium", c.text)}>
                            {exp.company}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {exp.partner}
                          </p>
                        </div>
                      </div>
                      <span className="hidden shrink-0 rounded-full border border-border/70 bg-background/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-muted-foreground sm:inline">
                        {exp.type}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3 w-3 text-primary" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-primary" />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="relative mt-4 space-y-2">
                      {exp.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2 text-sm text-foreground/80"
                        >
                          <ChevronRight className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", c.text)} />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="relative mt-4 flex flex-wrap gap-1.5">
                      {exp.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-border/70 bg-background/40 px-2 py-0.5 text-[11px] text-foreground/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="https://www.linkedin.com/in/kazi-nafis-nawaz/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card/50 px-4 py-2.5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
          >
            View full history on LinkedIn
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
