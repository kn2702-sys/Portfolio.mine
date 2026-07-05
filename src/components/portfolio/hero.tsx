"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowDown,
  ShieldCheck,
  Cpu,
  Network,
} from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { DigitalRain } from "./digital-rain";

function useTypewriter(words: string[], typeSpeed = 90, deleteSpeed = 45, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => i + 1);
      }, 0);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
          );
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.18] dark:opacity-[0.28]"
          style={{ backgroundImage: "url(/hero-bg.png)" }}
        />
        <div className="absolute inset-0 grid-bg opacity-60" />
        <DigitalRain />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-emerald-400/15 blur-[120px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-primary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Open to NOC / Network Support / IT Infrastructure roles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </motion.h1>

            {/* Terminal-style typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 rounded-lg border border-border/70 bg-card/60 p-4 font-mono text-sm shadow-lg backdrop-blur sm:text-base"
            >
              <div className="mb-2 flex items-center gap-1.5 border-b border-border/60 pb-2">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
                <span className="ml-2 text-xs text-muted-foreground">
                  nafis@portfolio: ~/network-status
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2">
                <span className="text-emerald-400">$</span>
                <span className="text-muted-foreground">netstat --role</span>
              </div>
              <div className="mt-1">
                <span className="text-glow text-lg font-semibold text-primary sm:text-xl">
                  <span className="terminal-cursor">{typed}</span>
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href={profile.resumeUrl}
                download
                className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40 hover:brightness-110"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download Resume
              </a>
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card/50 px-5 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary/50 hover:bg-primary/10"
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </button>
              <div className="flex items-center gap-1.5">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card/50 text-foreground backdrop-blur transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card/50 text-foreground backdrop-blur transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-5 flex items-center gap-2 font-mono text-xs text-muted-foreground"
            >
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {profile.location}
            </motion.div>
          </div>

          {/* Right: floating stat / shield card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Glow */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/30 via-emerald-400/20 to-teal-300/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-6 shadow-2xl backdrop-blur-xl">
                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-ring" />
                  Online
                </div>

                {/* Avatar / monogram */}
                <div className="flex items-center gap-4">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-500 font-mono text-2xl font-bold text-primary-foreground shadow-lg">
                    {profile.initials}
                    <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-emerald-500">
                      <ShieldCheck className="h-3 w-3 text-white" />
                    </span>
                  </div>
                  <div>
                    <p className="text-base font-semibold">{profile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      NOC · Network Support · IT Infrastructure
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-primary">
                      MCA Networking @ SRMIST · CGPA 9.59
                    </p>
                  </div>
                </div>

                {/* Mini stats */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { icon: Network, label: "Internships", value: "7+" },
                    { icon: Cpu, label: "Certs", value: "11+" },
                    { icon: ShieldCheck, label: "Net Tools", value: "6" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-lg border border-border/60 bg-background/40 p-3 text-center"
                    >
                      <s.icon className="mx-auto mb-1 h-4 w-4 text-primary" />
                      <p className="text-lg font-bold text-foreground">{s.value}</p>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Vendor chips */}
                <div className="mt-5">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Network Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Cisco", "Fortinet", "Juniper", "Palo Alto", "AWS", "Azure"].map(
                      (v) => (
                        <span
                          key={v}
                          className="rounded border border-border/70 bg-background/40 px-2 py-1 text-[11px] text-foreground/80"
                        >
                          {v}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Terminal footer line */}
                <div className="mt-5 border-t border-border/60 pt-3 font-mono text-[11px] text-muted-foreground">
                  <span className="text-emerald-400">●</span> network_status:{" "}
                  <span className="text-primary">operational</span> · uptime:{" "}
                  <span className="text-foreground">99.9%</span>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-6 -top-6 flex items-center gap-2 rounded-full border border-primary/40 bg-card/90 px-3 py-1.5 shadow-xl backdrop-blur"
              >
                <Network className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-medium">Always-On Network</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
        }
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary sm:flex"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
