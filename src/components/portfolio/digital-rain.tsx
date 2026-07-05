"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight canvas "digital rain" of security keywords + katakana.
 * Subtle, performant, and themed via the --primary CSS variable.
 */
const GLYPHS =
  "アカサタナハマヤラワ0123456789{}[]()<>/\\|=+-*&^%$#@!?TCP-IP-VLAN-DNS";

const KEYWORDS = ["TCP", "IP", "VLAN", "DNS", "DHCP", "VPN", "NAT", "OSPF", "BGP", "ARP", "ICMP", "SSH"];

export function DigitalRain({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];
    const fontSize = 14;
    let primary = "#34d399";

    const readPrimary = () => {
      const isDark = document.documentElement.classList.contains("dark");
      primary = isDark ? "#34d399" : "#059669";
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth ?? window.innerWidth;
      height = canvas.parentElement?.clientHeight ?? window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.floor(width / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor((Math.random() * height) / fontSize)
      );
      readPrimary();
    };

    resize();
    window.addEventListener("resize", resize);

    let frame = 0;
    const draw = () => {
      frame++;
      ctx.fillStyle = document.documentElement.classList.contains("dark")
        ? "rgba(15, 22, 21, 0.08)"
        : "rgba(245, 252, 250, 0.10)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;

      for (let i = 0; i < columns; i++) {
        if (frame % 2 === 0 && i % 2 === 0) continue;
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        const text =
          Math.random() > 0.92
            ? KEYWORDS[Math.floor(Math.random() * KEYWORDS.length)]
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

        ctx.fillStyle = i % 7 === 0 ? "#a7f3d0" : primary;
        ctx.globalAlpha = 0.3 + Math.random() * 0.4;
        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
