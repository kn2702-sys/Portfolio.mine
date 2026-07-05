"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Cloud,
  Code2,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import { skillCategories } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Cloud,
  Code2,
  Cpu,
};

const accentMap: Record<string, { text: string; bar: string; ring: string; bg: string }> = {
  emerald: {
    text: "text-emerald-500 dark:text-emerald-400",
    bar: "from-emerald-500 to-teal-400",
    ring: "ring-emerald-500/30",
    bg: "bg-emerald-500/10",
  },
  teal: {
    text: "text-teal-500 dark:text-teal-300",
    bar: "from-teal-500 to-cyan-400",
    ring: "ring-teal-500/30",
    bg: "bg-teal-500/10",
  },
};

function SkillBar({
  name,
  level,
  accent,
  delay,
}: {
  name: string;
  level: number;
  accent: string;
  delay: number;
}) {
  const a = accentMap[accent] ?? accentMap.emerald;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="group"
    >
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className={cn("font-mono text-xs", a.text)}>{level}%</span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.1, ease: "easeOut" }}
          className={cn(
            "relative h-full rounded-full bg-gradient-to-r",
            a.bar
          )}
        >
          <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const [active, setActive] = useState(skillCategories[0].id);
  const current =
    skillCategories.find((c) => c.id === active) ?? skillCategories[0];
  const CurrentIcon = iconMap[current.icon] ?? Cpu;

  return (
    <section id="skills" className="relative scroll-mt-20 py-20 sm:py-28">
      {/* subtle grid bg */}
      <div className="pointer-events-none absolute inset-0 -z-10 grid-bg opacity-30 mask-fade-b" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// skills"
          title={
            <>
              The{" "}
              <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
                tech arsenal
              </span>
            </>
          }
          description="Enterprise security, cloud infrastructure, and the code that ties them together — certified and battle-tested across five industry internships."
        />

        {/* Category tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon] ?? Cpu;
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={cn(
                  "group relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border bg-card/40 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {cat.title}
                <span className="font-mono text-[10px] text-muted-foreground">
                  {cat.skills.length}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="skill-active"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/10 ring-1 ring-primary/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active category panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
          >
            {/* Left: category highlight */}
            <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur sm:p-8">
              <div
                className={cn(
                  "absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl",
                  accentMap[current.accent].bg
                )}
              />
              <div
                className={cn(
                  "relative mb-4 flex h-14 w-14 items-center justify-center rounded-xl ring-1",
                  accentMap[current.accent].bg,
                  accentMap[current.accent].ring
                )}
              >
                <CurrentIcon
                  className={cn("h-7 w-7", accentMap[current.accent].text)}
                />
              </div>
              <h3 className="relative text-xl font-bold">{current.title}</h3>
              <p className="relative mt-2 text-sm text-muted-foreground">
                {current.id === "network-security" &&
                  "Hardening perimeters & east-west traffic with next-gen firewalls, Zero Trust and SASE."}
                {current.id === "cloud" &&
                  "Designing secure, scalable cloud topologies across AWS, Azure and Zscaler."}
                {current.id === "programming" &&
                  "Scripting automation, integrations and secure tooling across the stack."}
                {current.id === "ai-tools" &&
                  "Building full-stack apps & AI-powered features with modern frameworks."}
              </p>
              <div className="relative mt-6 flex flex-wrap gap-1.5">
                {current.skills.slice(0, 4).map((s) => (
                  <span
                    key={s.name}
                    className="rounded border border-border/70 bg-background/40 px-2 py-1 text-[11px] text-foreground/80"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: skill bars */}
            <div className="rounded-2xl border border-border/70 bg-card/40 p-6 backdrop-blur sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                {current.skills.map((s, i) => (
                  <SkillBar
                    key={s.name}
                    name={s.name}
                    level={s.level}
                    accent={current.accent}
                    delay={i * 0.06}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Marquee ticker of all tech */}
        <div className="relative mt-12 overflow-hidden rounded-xl border border-border/60 bg-card/30 py-3 backdrop-blur">
          <div className="flex w-max animate-marquee gap-3">
            {[...skillCategories, ...skillCategories].flatMap((c, ci) =>
              c.skills.map((s, si) => (
                <span
                  key={`${ci}-${c.id}-${s.name}-${si}`}
                  className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs text-foreground/70"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {s.name}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
