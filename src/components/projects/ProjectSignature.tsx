"use client";

import { useId, type ReactNode } from "react";

type Props = { slug: string; className?: string };

const BASE =
  "h-full w-full text-[color:var(--color-muted)] transition-colors duration-500 group-hover:text-[color:var(--color-signal)] group-focus-within:text-[color:var(--color-signal)]";

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 120 80" className={BASE} aria-hidden focusable="false">
      <rect x="0.5" y="0.5" width="119" height="79" fill="none" stroke="currentColor" strokeOpacity="0.4" />
      {children}
    </svg>
  );
}

function Signature({ slug, markerId }: { slug: string; markerId: string }) {
  switch (slug) {
    case "bramasoft-technologies":
      return (
        <Frame>
          <circle cx="20" cy="40" r="3" fill="currentColor" />
          <circle cx="50" cy="20" r="3" fill="currentColor" />
          <circle cx="50" cy="60" r="3" fill="currentColor" />
          <circle cx="80" cy="30" r="3" fill="currentColor" />
          <circle cx="80" cy="50" r="3" fill="currentColor" />
          <circle cx="105" cy="40" r="3" fill="currentColor" />
          <path d="M20 40 L50 20 L80 30 L105 40 L80 50 L50 60 Z" fill="none" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.55" />
          <path d="M20 40 L80 30 M20 40 L80 50 M50 20 L50 60" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" strokeDasharray="2 2" />
        </Frame>
      );
    case "medscanplus":
      return (
        <Frame>
          <rect x="18" y="18" width="84" height="44" fill="none" stroke="currentColor" strokeOpacity="0.5" />
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1={18 + i * 8.4} y1="18" x2={18 + i * 8.4} y2="62" stroke="currentColor" strokeOpacity="0.2" strokeWidth="0.5" />
          ))}
          <rect x="54" y="30" width="20" height="20" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="0.9" />
          <line x1="64" y1="18" x2="64" y2="62" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.9" strokeDasharray="4 3" />
        </Frame>
      );
    case "bramaflow":
      return (
        <Frame>
          <defs>
            <marker id={markerId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto">
              <path d="M 0 0 L 8 4 L 0 8 z" fill="currentColor" />
            </marker>
          </defs>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={14 + i * 20} y="34" width="12" height="12" fill="none" stroke="currentColor" strokeOpacity={i === 2 ? 0.95 : 0.4} strokeWidth={i === 2 ? 1 : 0.6} />
              {i < 4 ? (
                <path d={`M ${26 + i * 20} 40 L ${34 + i * 20} 40`} stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.7" markerEnd={`url(#${markerId})`} />
              ) : null}
            </g>
          ))}
        </Frame>
      );
    case "tchad-services":
      return (
        <Frame>
          <circle cx="60" cy="40" r="7" fill="none" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="60" cy="40" r="2.5" fill="currentColor" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (i * 60 * Math.PI) / 180;
            const x = 60 + Math.cos(angle) * 36;
            const y = 40 + Math.sin(angle) * 22;
            return (
              <g key={i}>
                <line x1="60" y1="40" x2={x} y2={y} stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="2 2" />
                <circle cx={x} cy={y} r="2" fill="currentColor" fillOpacity="0.7" />
              </g>
            );
          })}
        </Frame>
      );
    case "community-platforms":
      return (
        <Frame>
          <rect x="16" y="18" width="88" height="44" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="22" y="24" width="76" height="32" fill="none" stroke="currentColor" strokeOpacity="0.55" />
          <rect x="28" y="30" width="64" height="20" fill="none" stroke="currentColor" strokeOpacity="0.75" />
          <line x1="32" y1="36" x2="88" y2="36" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.5" />
          <line x1="32" y1="40" x2="70" y2="40" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.5" />
          <line x1="32" y1="44" x2="78" y2="44" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.5" />
        </Frame>
      );
    default:
      return (
        <Frame>
          <circle cx="60" cy="40" r="18" fill="none" stroke="currentColor" strokeOpacity="0.4" />
        </Frame>
      );
  }
}

export function ProjectSignature({ slug, className }: Props) {
  const markerId = useId();
  return (
    <div
      aria-hidden
      className={`relative aspect-[3/2] w-full overflow-hidden border border-[color:var(--color-line)] bg-[color:var(--color-vellum)]/40 ${className ?? ""}`}
    >
      <div className="absolute inset-0 p-3">
        <Signature slug={slug} markerId={`sig-arrow-${markerId.replace(/:/g, "")}`} />
      </div>
    </div>
  );
}
