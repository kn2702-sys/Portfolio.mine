"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CornerDownLeft,
  Download,
  Github,
  Linkedin,
  Mail,
  Sun,
  Moon,
  Home,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  Award,
  GraduationCap,
  MessageSquare,
  Activity,
  Network,
  type LucideIcon,
} from "lucide-react";
import { navItems, profile } from "@/lib/portfolio-data";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type Command = {
  id: string;
  label: string;
  hint: string;
  icon: LucideIcon;
  group: string;
  action: () => void;
  keywords?: string[];
};

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const { theme, setTheme } = useTheme();

  const setOpen = onOpenChange;

  const go = (id: string) => {
    setOpen(false);
    setQuery("");
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const sectionIcons: Record<string, LucideIcon> = {
    home: Home,
    about: User,
    skills: Cpu,
    noc: Activity,
    experience: Briefcase,
    topology: Network,
    projects: FolderGit2,
    certifications: Award,
    education: GraduationCap,
    contact: MessageSquare,
  };

  const commands = useMemo<Command[]>(() => {
    const nav: Command[] = navItems.map((n) => ({
      id: `nav-${n.id}`,
      label: n.label,
      hint: "Jump to section",
      icon: sectionIcons[n.id] ?? Home,
      group: "Navigation",
      action: () => go(n.id),
      keywords: [n.id, n.label.toLowerCase()],
    }));

    const actions: Command[] = [
      {
        id: "act-resume",
        label: "Download Resume",
        hint: "PDF",
        icon: Download,
        group: "Actions",
        action: () => {
          setOpen(false);
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = "";
          a.click();
        },
        keywords: ["cv", "download", "pdf"],
      },
      {
        id: "act-github",
        label: "Open GitHub",
        hint: profile.socials.github.replace("https://", ""),
        icon: Github,
        group: "Links",
        action: () => {
          setOpen(false);
          window.open(profile.socials.github, "_blank", "noreferrer");
        },
      },
      {
        id: "act-linkedin",
        label: "Open LinkedIn",
        hint: "linkedin",
        icon: Linkedin,
        group: "Links",
        action: () => {
          setOpen(false);
          window.open(profile.socials.linkedin, "_blank", "noreferrer");
        },
      },
      {
        id: "act-email",
        label: "Send Email",
        hint: profile.email,
        icon: Mail,
        group: "Links",
        action: () => {
          setOpen(false);
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: "act-theme",
        label: "Toggle theme",
        hint: theme === "dark" ? "→ light" : "→ dark",
        icon: theme === "dark" ? Sun : Moon,
        group: "Actions",
        action: () => {
          setTheme(theme === "dark" ? "light" : "dark");
          setOpen(false);
        },
        keywords: ["dark", "light", "mode", "appearance"],
      },
    ];

    return [...nav, ...actions];
  }, [theme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      [c.label, c.group, ...(c.keywords ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query, commands]);

  // Keyboard shortcut to open
  // Reset query + active when the palette closes
  useEffect(() => {
    if (!open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  // Escape to close (Ctrl/Cmd+K is handled by the parent navbar)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  // Reset active when filter changes
  useEffect(() => {
    setActive(0);
  }, [query]);

  // Keyboard nav inside palette
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        filtered[active]?.action();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, active]);

  // Group filtered results
  const groups = useMemo(() => {
    const g: Record<string, Command[]> = {};
    filtered.forEach((c) => {
      (g[c.group] ??= []).push(c);
    });
    return g;
  }, [filtered]);

  let flatIndex = -1;

  return (
    <>
      {/* Trigger button — rendered by caller, but also provide a floating hint */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[12vh]"
          >
            <div
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="relative w-full max-w-xl overflow-hidden rounded-xl border border-border/70 bg-card shadow-2xl"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 border-b border-border/60 px-4">
                <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sections, actions, links…"
                  className="w-full bg-transparent py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <kbd className="hidden shrink-0 rounded border border-border bg-background/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-[50vh] overflow-y-auto scrollbar-thin p-2">
                {filtered.length === 0 ? (
                  <div className="px-3 py-10 text-center text-sm text-muted-foreground">
                    No results for{" "}
                    <span className="font-mono text-foreground">“{query}”</span>
                  </div>
                ) : (
                  Object.entries(groups).map(([group, items]) => (
                    <div key={group} className="mb-1.5">
                      <p className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {group}
                      </p>
                      {items.map((c) => {
                        flatIndex += 1;
                        const idx = flatIndex;
                        const isActive = idx === active;
                        const Icon = c.icon;
                        return (
                          <button
                            key={c.id}
                            onMouseEnter={() => setActive(idx)}
                            onClick={() => c.action()}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors",
                              isActive
                                ? "bg-primary/10 text-primary"
                                : "text-foreground hover:bg-muted"
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-4 w-4 shrink-0",
                                isActive ? "text-primary" : "text-muted-foreground"
                              )}
                            />
                            <span className="flex-1 truncate">{c.label}</span>
                            <span className="shrink-0 truncate font-mono text-[11px] text-muted-foreground">
                              {c.hint}
                            </span>
                            {isActive && (
                              <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-primary" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-border/60 bg-background/40 px-4 py-2 font-mono text-[10px] text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <kbd className="rounded border border-border bg-background/60 px-1 py-0.5">↑</kbd>
                  <kbd className="rounded border border-border bg-background/60 px-1 py-0.5">↓</kbd>
                  navigate
                </span>
                <span className="inline-flex items-center gap-2">
                  <kbd className="rounded border border-border bg-background/60 px-1 py-0.5">↵</kbd>
                  select
                </span>
                <span>nafis@portfolio</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
