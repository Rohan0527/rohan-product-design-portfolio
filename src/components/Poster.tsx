import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Decorative motif illustrations for the project cards. */
export function ProjectArt({ project, className = '', showOverlay = true }: { project: Project; className?: string; showOverlay?: boolean }) {
  const a = project.palette.accent;
  if (project.thumbnail) {
    return (
      <div
        className={`absolute inset-0 overflow-hidden ${className}`}
        style={{ background: `linear-gradient(160deg, ${project.palette.from} 0%, ${project.palette.to} 100%)` }}
      >
        <img
          src={project.thumbnail}
          alt={`${project.title} thumbnail`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain object-top"
        />
        {showOverlay && <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />}
      </div>
    );
  }

  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'commerce' && (
          <g transform="translate(210 48)" fill="none" stroke={a} strokeOpacity="0.85" strokeWidth="2">
            <rect x="0" y="18" width="150" height="150" rx="14" />
            <path d="M18 142V92m28 50V72m28 70V108m28 34V56m28 86V82" strokeLinecap="round" />
            <path d="M18 142h112M18 92h112M18 72h112M18 56h112" strokeOpacity="0.22" />
            <circle cx="116" cy="34" r="18" />
            <path d="m108 34 6 6 11-13" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {(project.motif === 'sales' || project.motif === 'hr') && (
          <g transform="translate(204 44)" fill="none" stroke={a} strokeOpacity="0.85" strokeWidth="2">
            <rect x="0" y="0" width="156" height="168" rx="14" />
            <path d="M18 18h120M18 48h120M18 78h120M18 108h120M18 138h120" strokeOpacity="0.22" />
            <path d="M18 138v-42l28-18 24 18 28-42 40-18" strokeLinejoin="round" />
            <circle cx="46" cy="78" r="4" fill={a} stroke="none" /><circle cx="70" cy="96" r="4" fill={a} stroke="none" /><circle cx="98" cy="54" r="4" fill={a} stroke="none" /><circle cx="138" cy="36" r="4" fill={a} stroke="none" />
          </g>
        )}
        {project.motif === 'churn' && (
          <g transform="translate(210 48)" fill="none" stroke={a} strokeOpacity="0.85" strokeWidth="2">
            <rect x="0" y="18" width="150" height="150" rx="14" />
            <circle cx="75" cy="93" r="46" strokeOpacity="0.55" />
            <path d="M75 47v46l33 25" strokeLinecap="round" />
            <circle cx="75" cy="93" r="5" fill={a} stroke="none" />
            <path d="M18 18h34M18 30h20" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}
