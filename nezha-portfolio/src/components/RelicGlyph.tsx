import { useEffect, useRef } from 'react';
import { animate, svg } from 'animejs';
import type { RelicType } from '@/types';
import { cn } from '@/lib/utils';

interface RelicGlyphProps {
  type: RelicType;
  className?: string;
  animateOnTrigger?: number;
}

export function RelicGlyph({ type, className, animateOnTrigger }: RelicGlyphProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!animateOnTrigger || !svgRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const paths = svgRef.current.querySelectorAll<SVGGeometryElement>('path, circle, line, rect, polygon');
    if (paths.length === 0) return;

    const drawables = svg.createDrawable(paths);
    animate(drawables, {
      draw: ['0 0', '0 1'],
      duration: 720,
      ease: 'out(3)',
    });
  }, [animateOnTrigger]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-7 w-7', className)}
      aria-hidden="true"
    >
      {type === 'qiankun' && (
        <>
          <circle cx="24" cy="24" r="16" />
          <circle cx="24" cy="24" r="11.5" strokeDasharray="3 3" opacity="0.7" />
          <path d="M24 5v4M24 39v4M5 24h4M39 24h4" />
        </>
      )}
      {type === 'spear' && (
        <>
          <path d="M10 38L34 14" />
          <path d="M38 10l-9 3 6 6 3-9z" />
          <path d="M25 19c-2-3 1-6 4-5" />
          <path d="M29 23c3 2 6-1 5-4" />
          <path d="M14 34l-3 5 5-3" />
        </>
      )}
      {type === 'wheels' && (
        <>
          <circle cx="17" cy="26" r="9" />
          <circle cx="31" cy="22" r="9" />
          <path d="M17 17v18M8 26h18" opacity="0.65" />
          <path d="M31 13v18M22 22h18" opacity="0.65" />
          <path d="M6 34c3-2 5-1 7-3M37 11c2-2 4-2 6-3" />
        </>
      )}
      {type === 'sash' && (
        <>
          <path d="M7 33c6-12 13-14 18-6s12 6 16-12" />
          <path d="M9 38c6-10 12-11 17-4s10 5 14-9" opacity="0.65" />
        </>
      )}
      {type === 'lotus' && (
        <>
          <path d="M24 10c4 6 5 12 0 19-5-7-4-13 0-19z" />
          <path d="M24 29c-7-3-12-8-14-14 6 1 11 4 14 14z" />
          <path d="M24 29c7-3 12-8 14-14-6 1-11 4-14 14z" />
          <path d="M12 33c4 2 8 3 12 3s8-1 12-3" />
        </>
      )}
      {type === 'cauldron' && (
        <>
          <path d="M13 15h22l-2 15a9 9 0 0 1-18 0l-2-15z" />
          <path d="M13 15v-4h4v4M35 15v-4h-4v4" />
          <path d="M18 35l-2 5M30 35l2 5M24 37v4" />
          <path d="M22 19l3 5-2 4" opacity="0.85" />
        </>
      )}
      {type === 'seal' && (
        <>
          <rect x="10" y="10" width="28" height="28" rx="3" />
          <rect x="14" y="14" width="20" height="20" rx="1.5" opacity="0.6" />
          <path d="M24 17v14M18 24h12" />
        </>
      )}
    </svg>
  );
}
