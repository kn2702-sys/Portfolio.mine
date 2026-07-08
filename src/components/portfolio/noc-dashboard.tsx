"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Server,
  Wifi,
  ShieldAlert,
  Cpu,
  Gauge,
  Zap,
} from "lucide-react";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

/**
 * Simulated NOC (Network Operations Center) live monitoring panel.
 * Metrics update on an interval to feel like a real ops dashboard.
 * Purely cosmetic / illustrative — demonstrates a NOC engineer's mindset.
 */

type Metric = {
  id: string;
  label: string;
  icon: typeof Activity;
  unit: string;
  base: number;
  variance: number;
  decimals: number;
  invert?: boolean; // lower is better
  value: number;
  prev: number;
};

const initialMetrics: Metric[] = [
  { id: "uptime", label: "Network Uptime", icon: Activity, unit: "%", base: 99.97, variance: 0.02, decimals: 2, value: 99.97, prev: 99.97 },
  { id: "latency", label: "Avg Latency", icon: Zap, unit: "ms", base: 18, variance: 6, decimals: 0, invert: true, value: 18, prev: 18 },
  { id: "throughput", label: "Throughput", icon: ArrowUpRight, unit: "Gbps", base: 4.8, variance: 1.1, decimals: 1, value: 4.8, prev: 4.8 },
  { id: "packet-loss", label: "Packet Loss", icon: ArrowDownRight, unit: "%", base: 0.04, variance: 0.03, decimals: 2, invert: true, value: 0.04, prev: 0.04 },
];

const alerts = [
  { level: "ok", text: "All core links operational", time: "now" },
  { level: "info", text: "BGP peer 10.0.0.2 — session established", time: "2m ago" },
  { level: "warn", text: "VLAN 30 interface utilization 72%", time: "6m ago" },
  { level: "ok", text: "VPN tunnel site-B rekey successful", time: "11m ago" },
  { level: "info", text: "DHCP scope 10.10.20.0/24 — 62% leased", time: "18m ago" },
];

const alertStyles: Record<string, { dot: string; text: string }> = {
  ok: { dot: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
  info: { dot: "bg-teal-500", text: "text-teal-600 dark:text-teal-300" },
  warn: { dot: "bg-amber-500", text: "text-amber-600 dark:text-amber-400" },
  crit: { dot: "bg-red-500", text: "text-red-600 dark:text-red-400" },
};

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 120;
  const h = 36;
  if (data.length < 2) return <svg width={w} height={h} className="opacity-60" />;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const areaPts = `0,${h} ${pts} ${w},${h}`;
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline
        points={areaPts}
        fill={color}
        opacity={0.12}
        stroke="none"
      />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NocDashboard() {
  // Combined metrics + sparkline series in one state to avoid cascading setState
  const [state, setState] = useState<{
    metrics: Metric[];
    series: Record<string, number[]>;
  }>(() => ({
    metrics: initialMetrics,
    series: initialMetrics.reduce(
      (acc, m) => ({
        ...acc,
        [m.id]: [m.value, m.value, m.value, m.value, m.value],
      }),
      {} as Record<string, number[]>
    ),
  }));
  const [clock, setClock] = useState("");

  // Live metric + series updates in a single interval tick
  useEffect(() => {
    const id = setInterval(() => {
      setState((prev) => {
        const nextMetrics = prev.metrics.map((m) => {
          const drift = (Math.random() - 0.5) * m.variance;
          let next = m.base + drift;
          if (m.id === "uptime") next = Math.min(100, Math.max(99.9, next));
          if (m.id === "packet-loss") next = Math.min(0.2, Math.max(0, next));
          if (m.id === "latency") next = Math.max(8, next);
          if (m.id === "throughput") next = Math.max(2.5, next);
          return { ...m, prev: m.value, value: next };
        });
        const nextSeries: Record<string, number[]> = {};
        nextMetrics.forEach((m) => {
          const arr = prev.series[m.id] ?? [];
          nextSeries[m.id] = [...arr.slice(-19), m.value];
        });
        return { metrics: nextMetrics, series: nextSeries };
      });
    }, 2000);
    return () => clearInterval(id);
  }, []);

  // NOC clock
  useEffect(() => {
    const update = () => {
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "UTC",
        }) + " UTC"
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="noc" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-bg opacity-30" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// live ops"
          title={
            <>
              NOC monitoring,{" "}
              <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
                live in your browser
              </span>
            </>
          }
          description="A simulated Network Operations Center dashboard — the kind of panel I'd monitor, triage and keep green. Metrics update every two seconds."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 overflow-hidden rounded-2xl border border-border/70 bg-card/60 backdrop-blur"
        >
          {/* Dashboard header bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-background/40 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-sm font-semibold text-foreground">
                noc-dashboard
              </span>
              <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                ~/network/monitoring
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Server className="h-3 w-3 text-primary" /> 24 nodes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wifi className="h-3 w-3 text-primary" /> 6 links
              </span>
              <span className="hidden items-center gap-1.5 sm:inline-flex">
                <Gauge className="h-3 w-3 text-primary" /> {clock}
              </span>
            </div>
          </div>

          {/* Metric grid */}
          <div className="grid gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-4">
            {state.metrics.map((m) => {
              const Icon = m.icon;
              const better = !m.invert;
              const trendUp = m.value > m.prev;
              const improved = better ? trendUp : !trendUp;
              const color =
                m.id === "uptime"
                  ? "#34d399"
                  : m.id === "latency"
                    ? "#2dd4bf"
                    : m.id === "throughput"
                      ? "#34d399"
                      : "#2dd4bf";
              return (
                <div
                  key={m.id}
                  className="bg-card/70 p-5 transition-colors hover:bg-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {m.label}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 text-[11px] font-medium",
                        improved ? "text-emerald-500" : "text-amber-500"
                      )}
                    >
                      {trendUp ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {Math.abs(m.value - m.prev).toFixed(m.decimals)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-2xl font-bold tabular-nums tracking-tight text-foreground">
                        {m.value.toFixed(m.decimals)}
                        <span className="ml-1 text-sm font-normal text-muted-foreground">
                          {m.unit}
                        </span>
                      </p>
                    </div>
                    <Sparkline data={state.series[m.id] ?? []} color={color} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lower: topology strip + event log */}
          <div className="grid gap-px bg-border/40 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Node health strip */}
            <div className="bg-card/70 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <Cpu className="h-3.5 w-3.5 text-primary" /> Node Health
                </span>
                <span className="font-mono text-[11px] text-emerald-500">22/24 healthy</span>
              </div>
              <div className="grid grid-cols-12 gap-1.5 sm:grid-cols-16">
                {Array.from({ length: 24 }).map((_, i) => {
                  const state = i === 7 || i === 15 ? "warn" : i === 22 ? "down" : "ok";
                  const cls =
                    state === "ok"
                      ? "bg-emerald-500/80"
                      : state === "warn"
                        ? "bg-amber-500/80"
                        : "bg-red-500/80";
                  return (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.6 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.02 }}
                      title={`node-${i + 1}: ${state}`}
                      className={cn(
                        "aspect-square rounded-sm transition-transform hover:scale-125",
                        cls
                      )}
                    />
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-emerald-500/80" /> healthy
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-amber-500/80" /> warning
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-red-500/80" /> down
                </span>
              </div>
            </div>

            {/* Event log */}
            <div className="bg-card/70 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <ShieldAlert className="h-3.5 w-3.5 text-primary" /> Event Log
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">tail -f</span>
              </div>
              <ul className="max-h-44 space-y-2 overflow-y-auto scrollbar-thin pr-1">
                {alerts.map((a, i) => {
                  const s = alertStyles[a.level] ?? alertStyles.info;
                  return (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                      className="flex items-start gap-2 text-xs"
                    >
                      <span className={cn("mt-1 h-1.5 w-1.5 shrink-0 rounded-full", s.dot)} />
                      <span className="flex-1 text-foreground/85">{a.text}</span>
                      <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                        {a.time}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Footer status line */}
          <div className="border-t border-border/60 bg-background/40 px-5 py-2.5 font-mono text-[11px] text-muted-foreground">
            <span className="text-emerald-500">●</span> overall_status:{" "}
            <span className="text-primary">operational</span> · monitoring:{" "}
            <span className="text-foreground/80">active</span> · last_poll:{" "}
            <span className="text-foreground/80">{clock}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
