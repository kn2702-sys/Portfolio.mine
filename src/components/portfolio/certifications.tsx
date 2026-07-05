"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Cloud,
  Cpu,
  Award,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";
import { certifications } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Cloud,
  Cpu,
};

const colorMap: Record<string, { text: string; bg: string; ring: string; border: string }> = {
  emerald: {
    text: "text-emerald-500 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    ring: "ring-emerald-500/30",
    border: "hover:border-emerald-500/50",
  },
  teal: {
    text: "text-teal-500 dark:text-teal-300",
    bg: "bg-teal-500/10",
    ring: "ring-teal-500/30",
    border: "hover:border-teal-500/50",
  },
};

export function Certifications() {
  const totalCount = certifications.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="certifications" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// certifications"
          title={
            <>
              Verified{" "}
              <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
                credentials
              </span>
            </>
          }
          description={`${totalCount} industry certifications across security, cloud/network and AI fundamentals — proof of applied, vendor-backed knowledge.`}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {certifications.map((group, gi) => {
            const Icon = iconMap[group.icon] ?? Award;
            const c = colorMap[group.color] ?? colorMap.emerald;
            return (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: gi * 0.1 }}
                className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur"
              >
                <div
                  className={cn(
                    "absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl",
                    c.bg
                  )}
                />
                <div className="relative mb-5 flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-lg ring-1",
                      c.bg,
                      c.ring
                    )}
                  >
                    <Icon className={cn("h-5 w-5", c.text)} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {group.group}
                    </h3>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {group.items.length} credential{group.items.length > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                <ul className="relative space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={`${item.name}-${item.issuer}`}
                      className={cn(
                        "flex items-start gap-2.5 rounded-lg border border-border/60 bg-background/40 p-3 transition-colors",
                        c.border
                      )}
                    >
                      <BadgeCheck className={cn("mt-0.5 h-4 w-4 shrink-0", c.text)} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {item.issuer}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
