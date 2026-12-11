import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

/**
 * Per-element scroll-triggered Anime.js entrance hook.
 * Observing each target individually ensures tall sections and grids
 * never leave lower cards waiting at opacity 0.
 */
export function useAnimeReveal<T extends HTMLElement = HTMLDivElement>(
  selector = '[data-reveal]',
  options?: {
    y?: number;
    duration?: number;
    staggerMs?: number;
    threshold?: number;
  }
) {
  const ref = useRef<T | null>(null);
  const y = options?.y ?? 22;
  const duration = options?.duration ?? 600;
  const staggerMs = options?.staggerMs ?? 55;
  const threshold = options?.threshold ?? 0.04;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (targets.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      targets.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    const revealed = new WeakSet<HTMLElement>();

    const revealElement = (el: HTMLElement, batchIndex: number) => {
      if (revealed.has(el)) return;
      revealed.add(el);
      animate(el, {
        opacity: [0, 1],
        translateY: [y, 0],
        duration,
        delay: Math.min(batchIndex * staggerMs, 220),
        ease: 'out(4)',
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            revealElement(el, batchIdx++);
            observer.unobserve(el);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    let immediateIdx = 0;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.style.opacity = '1';
        el.style.transform = 'none';
        revealed.add(el);
        immediateIdx++;
      } else {
        el.style.opacity = '0';
        el.style.transform = `translateY(${y}px)`;
        observer.observe(el);
      }
    });

    void immediateIdx;
    return () => observer.disconnect();
  }, [selector, y, duration, staggerMs, threshold]);

  return ref;
}
