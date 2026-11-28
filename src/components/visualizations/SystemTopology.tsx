"use client";

import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

type NodeId =
  | "user"
  | "edge"
  | "runtime"
  | "api"
  | "db"
  | "cloud"
  | "ai"
  | "auth"
  | "obs";

type Node = {
  id: NodeId;
  index: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: "signal" | "data";
};

type Edge = { from: NodeId; to: NodeId; curve?: number };

const nodes: Node[] = [
  { id: "user",    index: "01", label: "User",          sub: "touch · click",    x:  20, y:  70, w: 110, h: 54 },
  { id: "edge",    index: "02", label: "Edge · CDN",    sub: "static · cache",    x: 160, y:  70, w: 120, h: 54 },
  { id: "runtime", index: "03", label: "Next.js",       sub: "RSC · Actions",     x: 310, y:  70, w: 140, h: 54, tone: "signal" },
  { id: "api",     index: "04", label: "API Layer",     sub: "REST · typed",      x: 480, y:  70, w: 140, h: 54 },
  { id: "auth",    index: "05", label: "Auth",          sub: "JWT · RBAC",        x: 160, y: 210, w: 120, h: 54 },
  { id: "db",      index: "06", label: "Database",      sub: "Postgres",          x: 310, y: 210, w: 140, h: 54 },
  { id: "cloud",   index: "07", label: "Cloud",         sub: "Docker · CI/CD",    x: 480, y: 210, w: 140, h: 54, tone: "data" },
  { id: "obs",     index: "08", label: "Observability", sub: "logs · traces",     x: 310, y: 320, w: 140, h: 54 },
  { id: "ai",      index: "09", label: "AI Services",   sub: "LLM · local",       x: 480, y: 320, w: 140, h: 54 },
];

const edges: Edge[] = [
  { from: "user",    to: "edge" },
  { from: "edge",    to: "runtime" },
  { from: "runtime", to: "api" },
  { from: "runtime", to: "auth",  curve: 40 },
  { from: "api",     to: "db",    curve: -20 },
  { from: "api",     to: "cloud" },
  { from: "cloud",   to: "ai" },
  { from: "db",      to: "obs" },
  { from: "runtime", to: "db",    curve: 10 },
];

function nodeCenter(n: Node) {
  return { cx: n.x + n.w / 2, cy: n.y + n.h / 2 };
}

function edgePath(a: Node, b: Node, curve = 0) {
  const { cx: ax, cy: ay } = nodeCenter(a);
  const { cx: bx, cy: by } = nodeCenter(b);
  const sameRow = Math.abs(ay - by) < 10;
  const sx = sameRow ? (ax < bx ? a.x + a.w : a.x) : ax;
  const sy = sameRow ? ay : (ay < by ? a.y + a.h : a.y);
  const ex = sameRow ? (bx > ax ? b.x : b.x + b.w) : bx;
  const ey = sameRow ? by : (by > ay ? b.y : b.y + b.h);
  const mx = (sx + ex) / 2;
  const my = (sy + ey) / 2 + curve;
  return `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`;
}

export function SystemTopology() {
  const t = useTranslations("topology");
  const [hover, setHover] = useState<NodeId | null>(null);
  const reduced = usePrefersReducedMotion();

  const connected = useMemo(() => {
    if (!hover) return new Set<string>();
    return new Set(
      edges
        .filter((e) => e.from === hover || e.to === hover)
        .map((e) => `${e.from}->${e.to}`),
    );
  }, [hover]);

  const active = hover ? nodes.find((n) => n.id === hover) : null;

  return (
    <div className="crosshair relative bg-[color:var(--color-vellum)]/60 p-4 sm:p-6">
      <span className="ch-tl" />
      <span className="ch-br" />

      <div className="mb-3 flex items-center justify-between">
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
          {t("caption")}
        </span>
        <span className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
          <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--color-signal)]" />
          {t("liveTag")}
        </span>
      </div>

      <svg
        viewBox="0 0 640 400"
        role="group"
        aria-labelledby="topology-title topology-desc"
        className="h-auto w-full"
      >
        <title id="topology-title">{t("title")}</title>
        <desc id="topology-desc">{t("desc")}</desc>
        <defs>
          <pattern id="gridPattern" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(230,232,236,0.03)" strokeWidth="1" />
          </pattern>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>
        <rect width="640" height="400" fill="url(#gridPattern)" />

        {edges.map((e, i) => {
          const a = nodes.find((n) => n.id === e.from);
          const b = nodes.find((n) => n.id === e.to);
          if (!a || !b) return null;
          const key = `${e.from}->${e.to}`;
          const isActive = connected.has(key);
          const d = edgePath(a, b, e.curve ?? 0);
          return (
            <motion.g
              key={key}
              style={{ color: isActive ? "var(--color-signal)" : "var(--color-line-strong)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: reduced ? 0 : 0.8,
                delay: reduced ? 0 : 0.2 + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <path
                d={d}
                fill="none"
                stroke="currentColor"
                strokeWidth={isActive ? 1.5 : 1}
                strokeDasharray="4 6"
                markerEnd="url(#arrow)"
              />
              {!reduced && !hover && (
                <circle r="2" fill="var(--color-signal)" opacity="0.8">
                  <animateMotion dur={`${3 + (i % 3)}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </motion.g>
          );
        })}

        {nodes.map((n, i) => {
          const isHover = hover === n.id;
          const isConnected =
            hover !== null && hover !== n.id &&
            edges.some(
              (e) => (e.from === hover && e.to === n.id) || (e.to === hover && e.from === n.id),
            );
          const stroke = isHover
            ? "var(--color-signal)"
            : isConnected
              ? "var(--color-text)"
              : n.tone === "signal"
                ? "var(--color-signal)"
                : "var(--color-line-strong)";
          const labelColor = isHover
            ? "var(--color-signal)"
            : n.tone === "signal"
              ? "var(--color-signal)"
              : "var(--color-text)";
          return (
            <motion.g
              key={n.id}
              onHoverStart={() => setHover(n.id)}
              onHoverEnd={() => setHover(null)}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0.15 : 0.5,
                delay: reduced ? 0 : 0.1 + i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ cursor: "default" }}
            >
              <rect x={n.x} y={n.y} width={n.w} height={n.h} fill="var(--color-ink)" stroke={stroke} strokeWidth={isHover ? 1.5 : 1} />
              <text x={n.x + 10} y={n.y + 15} fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-muted)" letterSpacing="0.14em">
                {n.index}
              </text>
              <text x={n.x + 10} y={n.y + 32} fontSize="13" fontFamily="var(--font-sans)" fill={labelColor} fontWeight="500">
                {n.label}
              </text>
              <text x={n.x + 10} y={n.y + 46} fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-muted)" letterSpacing="0.08em">
                {n.sub}
              </text>
              {[
                [n.x, n.y],
                [n.x + n.w, n.y],
                [n.x, n.y + n.h],
                [n.x + n.w, n.y + n.h],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r={isHover ? 2.5 : 1.5}
                  fill={isHover ? "var(--color-signal)" : "var(--color-line-strong)"}
                />
              ))}
            </motion.g>
          );
        })}
      </svg>

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
          {active ? active.label.toUpperCase() : t("hoverHint")}
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
          {active ? active.sub : t("nodeStats")}
        </span>
      </div>
    </div>
  );
}
