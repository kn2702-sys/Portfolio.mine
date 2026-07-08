"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Router,
  Server,
  ShieldCheck,
  Laptop,
  Wifi,
  Cloud,
  Printer,
  Info,
} from "lucide-react";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

/**
 * Interactive enterprise network topology diagram (SVG + React).
 * Click a node to see its role/spec in the side panel.
 * Demonstrates real network architecture thinking for a NOC role.
 */

type Node = {
  id: string;
  label: string;
  sub: string;
  icon: typeof Globe;
  x: number;
  y: number;
  color: "emerald" | "teal" | "amber";
  detail: string;
};

const nodes: Node[] = [
  {
    id: "isp",
    label: "ISP / WAN",
    sub: "Public uplink",
    icon: Globe,
    x: 50,
    y: 40,
    color: "teal",
    detail: "Redundant ISP uplinks (primary + backup) terminating into the edge router. BGP peering for failover.",
  },
  {
    id: "edge",
    label: "Edge Router",
    sub: "Juniper MX",
    icon: Router,
    x: 50,
    y: 150,
    color: "emerald",
    detail: "Perimeter routing, NAT, ACLs and BGP failover. Junos CLI configured — static + dynamic routes to internal segments.",
  },
  {
    id: "fw",
    label: "NGFW",
    sub: "FortiGate / Palo Alto",
    icon: ShieldCheck,
    x: 50,
    y: 260,
    color: "emerald",
    detail: "Next-gen firewall inspection: deep packet filtering, IPS, application-aware policies. Segments trusted / untrusted zones.",
  },
  {
    id: "core",
    label: "Core Switch (L3)",
    sub: "Routed backbone",
    icon: Server,
    x: 50,
    y: 370,
    color: "teal",
    detail: "Layer-3 core handling inter-VLAN routing. High-throughput, redundant uplinks to distribution switches.",
  },
  {
    id: "vlan10",
    label: "VLAN 10 — Servers",
    sub: "10.10.10.0/24",
    icon: Server,
    x: 22,
    y: 490,
    color: "emerald",
    detail: "Server farm segment. DHCP-reserved, static leases for infrastructure services (DNS, DHCP, file, app servers).",
  },
  {
    id: "vlan20",
    label: "VLAN 20 — Users",
    sub: "10.10.20.0/24",
    icon: Laptop,
    x: 50,
    y: 490,
    color: "teal",
    detail: "End-user workstations. DHCP-scoped, 62% leased. Internet-bound traffic policy-routed through the NGFW.",
  },
  {
    id: "vlan30",
    label: "VLAN 30 — Wi-Fi",
    sub: "10.10.30.0/24",
    icon: Wifi,
    x: 78,
    y: 490,
    color: "amber",
    detail: "Wireless segment via access points. Currently at 72% utilization — candidate for load-balancing or channel re-tuning.",
  },
  {
    id: "vpn",
    label: "VPN Gateway",
    sub: "Remote access",
    icon: Globe,
    x: 84,
    y: 260,
    color: "teal",
    detail: "IPsec VPN tunnels for remote sites & WFH users. Rekey + session monitoring — site-B rekey last successful.",
  },
  {
    id: "cloud",
    label: "Cloud (AWS/Azure)",
    sub: "Site-to-site",
    icon: Cloud,
    x: 84,
    y: 150,
    color: "emerald",
    detail: "Site-to-site VPN to AWS VPC & Azure VNet. EC2, IAM and VPC peering configured during AWS Academy internship.",
  },
];

const links: [string, string][] = [
  ["isp", "edge"],
  ["edge", "fw"],
  ["fw", "core"],
  ["core", "vlan10"],
  ["core", "vlan20"],
  ["core", "vlan30"],
  ["fw", "vpn"],
  ["vpn", "cloud"],
];

const colorMap = {
  emerald: { stroke: "#34d399", fill: "rgba(52,211,153,0.12)", text: "text-emerald-500 dark:text-emerald-400", ring: "ring-emerald-500/40" },
  teal: { stroke: "#2dd4bf", fill: "rgba(45,212,191,0.12)", text: "text-teal-500 dark:text-teal-300", ring: "ring-teal-500/40" },
  amber: { stroke: "#fbbf24", fill: "rgba(251,191,36,0.12)", text: "text-amber-500 dark:text-amber-400", ring: "ring-amber-500/40" },
};

// SVG viewBox: 0..100 wide, 0..560 tall (nodes use same x/y units)
const VB_W = 100;
const VB_H = 580;

export function NetworkTopology() {
  const [selected, setSelected] = useState<string>("fw");
  const sel = nodes.find((n) => n.id === selected) ?? nodes[2];
  const selColor = colorMap[sel.color];

  return (
    <section id="topology" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// architecture"
          title={
            <>
              Enterprise{" "}
              <span className="bg-gradient-to-r from-primary to-teal-300 bg-clip-text text-transparent">
                network topology
              </span>
            </>
          }
          description="A reference enterprise network I can design, configure and troubleshoot — from ISP edge through NGFW, core switching, VLAN segmentation and site-to-cloud VPN. Tap any node to inspect it."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-4 backdrop-blur sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Router className="h-3.5 w-3.5 text-primary" /> topology.svg
              </span>
              <span>click a node →</span>
            </div>

            <svg
              viewBox={`0 0 ${VB_W} ${VB_H}`}
              className="h-[560px] w-full"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Enterprise network topology diagram"
            >
              {/* Links */}
              {links.map(([from, to], i) => {
                const a = nodes.find((n) => n.id === from)!;
                const b = nodes.find((n) => n.id === to)!;
                const active = selected === from || selected === to;
                return (
                  <g key={i}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={active ? "#34d399" : "currentColor"}
                      className={active ? "" : "text-border"}
                      strokeWidth={active ? 1.4 : 0.8}
                      strokeDasharray={active ? "0" : "3 2"}
                      opacity={active ? 0.9 : 0.5}
                    />
                    {/* animated packet on active link */}
                    {active && (
                      <motion.circle
                        r={1.4}
                        fill="#34d399"
                        initial={{ cx: a.x, cy: a.y }}
                        animate={{ cx: [a.x, b.x], cy: [a.y, b.y] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((n) => {
                const c = colorMap[n.color];
                const isSel = selected === n.id;
                const Icon = n.icon;
                return (
                  <g
                    key={n.id}
                    onClick={() => setSelected(n.id)}
                    className="cursor-pointer"
                    role="button"
                    aria-label={n.label}
                  >
                    {/* hit area */}
                    <circle cx={n.x} cy={n.y} r={9} fill="transparent" />
                    {/* selection ring */}
                    {isSel && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={7.5}
                        fill="none"
                        stroke={c.stroke}
                        strokeWidth={0.5}
                        opacity={0.6}
                      >
                        <animate
                          attributeName="r"
                          values="7.5;9;7.5"
                          dur="2s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                    {/* node body */}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={5.5}
                      fill={c.fill}
                      stroke={c.stroke}
                      strokeWidth={isSel ? 0.8 : 0.5}
                    />
                    {/* icon (rendered as foreignObject for lucide) */}
                    <foreignObject x={n.x - 2.5} y={n.y - 2.5} width={5} height={5}>
                      <div className="flex h-full w-full items-center justify-center">
                        <Icon className={cn("h-[5px] w-[5px]", c.text)} />
                      </div>
                    </foreignObject>
                    {/* label */}
                    <text
                      x={n.x}
                      y={n.y + 9.5}
                      textAnchor="middle"
                      className="fill-foreground"
                      style={{ fontSize: "2.6px", fontWeight: 600 }}
                    >
                      {n.label}
                    </text>
                    <text
                      x={n.x}
                      y={n.y + 12.5}
                      textAnchor="middle"
                      className="fill-muted-foreground"
                      style={{ fontSize: "2px" }}
                    >
                      {n.sub}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* legend */}
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> routing / security
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-teal-500" /> transport / access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-500" /> needs attention
              </span>
            </div>
          </motion.div>

          {/* Inspector panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur"
          >
            <div className="mb-4 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <Info className="h-3.5 w-3.5 text-primary" /> node inspector
            </div>

            <motion.div
              key={sel.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className={cn(
                  "mb-4 flex h-14 w-14 items-center justify-center rounded-xl ring-1",
                  colorMap[sel.color].fill,
                  colorMap[sel.color].ring
                )}
              >
                <sel.icon className={cn("h-7 w-7", colorMap[sel.color].text)} />
              </div>
              <h3 className="text-xl font-bold text-foreground">{sel.label}</h3>
              <p className={cn("mt-0.5 font-mono text-sm", colorMap[sel.color].text)}>
                {sel.sub}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {sel.detail}
              </p>
            </motion.div>

            <div className="mt-6 border-t border-border/60 pt-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Concepts demonstrated
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "BGP failover",
                  "NAT",
                  "ACLs",
                  "Inter-VLAN routing",
                  "NGFW inspection",
                  "IPsec VPN",
                  "Subnetting",
                  "DHCP/DNS",
                  "Site-to-site VPN",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded border border-border/70 bg-background/40 px-2 py-0.5 text-[11px] text-foreground/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-border/60 bg-background/40 p-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
              <span className="text-emerald-500">$</span> show interface {sel.id}
              <br />
              <span className="text-foreground/80">status:</span>{" "}
              <span className="text-primary">up</span> ·{" "}
              <span className="text-foreground/80">admin:</span>{" "}
              <span className="text-primary">up</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
