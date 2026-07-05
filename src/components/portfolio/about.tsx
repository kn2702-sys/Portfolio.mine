"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cloud, Network, Server, Target, Sparkles } from "lucide-react";
import { profile, stats } from "@/lib/portfolio-data";
import { SectionHeading } from "./section-heading";
import { useCountUp } from "@/hooks/use-count-up";

function StatCard({
  value,
  suffix,
  decimals,
  label,
  delay,
}: {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  delay: number;
}) {
  const { formatted, ref } = useCountUp(value, 1600, decimals ?? 0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      className="group relative overflow-hidden rounded-xl border border-border/70 bg-card/60 p-5 backdrop-blur transition-colors hover:border-primary/50"
    >
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
      <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        <span ref={ref}>{formatted}</span>
        <span className="text-primary">{suffix}</span>
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
}

const highlights = [
  {
    icon: Network,
    title: "Networking Core",
    text: "TCP/IP, routing & switching, VLANs, VPN, DNS/DHCP, subnetting — the fundamentals that keep networks reachable.",
  },
  {
    icon: ShieldCheck,
    title: "Firewall & Security",
    text: "Configured Palo Alto NGFW, FortiGate policies, VPN tunnels and Junos CLI routing across 7+ internships.",
  },
  {
    icon: Server,
    title: "IT Support & Monitoring",
    text: "Windows/Linux admin, incident management, network monitoring, remote troubleshooting and ticketing.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    text: "Hands-on with AWS VPC/IAM/EC2, Azure and Zscaler Zero Trust Exchange for secure cloud connectivity.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// about"
          title={
            <>
              Keeping networks{" "}
              <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
                always-on
              </span>{" "}
              one packet at a time
            </>
          }
          description="A networking & IT infrastructure specialist who blends hands-on vendor experience with real build skills — from configuring firewalls & VPNs to monitoring, troubleshooting and automation."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Bio card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur sm:p-8"
          >
            <div className="absolute right-4 top-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <Target className="h-3 w-3 text-primary" /> profile.md
            </div>
            <div className="mb-4 flex items-center gap-2 font-mono text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              <span className="text-muted-foreground">cat</span> summary.txt
            </div>
            <p className="text-pretty text-base leading-relaxed text-foreground/90 sm:text-lg">
              {profile.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "TCP/IP",
                "Routing & Switching",
                "VLAN & VPN",
                "Network Monitoring",
                "Firewall Config",
                "Python",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border/70 bg-background/40 px-3 py-1 text-xs text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <StatCard
                key={s.label}
                value={s.value}
                suffix={s.suffix}
                decimals={s.decimals}
                label={s.label}
                delay={i * 0.08}
              />
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-xl border border-border/70 bg-card/40 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-card/70"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/30 transition-transform group-hover:scale-110">
                <h.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{h.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {h.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
