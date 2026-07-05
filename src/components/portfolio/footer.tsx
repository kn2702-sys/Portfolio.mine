"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowUp, Terminal, Heart } from "lucide-react";
import { profile, navItems } from "@/lib/portfolio-data";

export function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const t = new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Asia/Kolkata",
      });
      setTime(t);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative mt-auto border-t border-border/60 bg-card/40 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-primary">
                <Terminal className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">{profile.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {profile.headline.split("|")[0].trim()}
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {profile.tagline}
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                IST {time}
              </span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navItems.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() =>
                      document
                        .getElementById(n.id)
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Connect
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
                { icon: Phone, href: `tel:${profile.phone}`, label: "Phone" },
                { icon: Github, href: profile.socials.github, label: "GitHub" },
                { icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background/40 text-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href={profile.resumeUrl}
              download
              className="mt-3 inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. Built with
            <Heart className="h-3 w-3 fill-primary text-primary" />
            using Next.js &amp; Tailwind.
          </p>
          <motion.button
            whileHover={{ y: -2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            Back to top <ArrowUp className="h-3 w-3" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
