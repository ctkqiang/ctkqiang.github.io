import { useEffect, useRef } from 'react';
import { animate, createTimeline, stagger, svg } from 'animejs';
import { ArrowDownRight, ArrowUpRight, Flame, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { profile } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function HeroSection() {
  const { isZh, t, polarity, awakened, triggerAwaken } = useApp();
  const sectionRef = useRef<HTMLElement | null>(null);
  const ringGroupRef = useRef<SVGGElement | null>(null);
  const surgeRef = useRef<SVGGElement | null>(null);
  const countersRef = useRef<Array<HTMLSpanElement | null>>([]);

  // Primary Anime.js v4 choreographed entrance + ambient SVG motion
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const chars = root.querySelectorAll<HTMLElement>('[data-hero-char]');
    const reveals = root.querySelectorAll<HTMLElement>('[data-hero-reveal]');
    const sashPaths = root.querySelectorAll<SVGPathElement>('.hero-sash-draw');
    const ringPaths = root.querySelectorAll<SVGGeometryElement>('.hero-ring-draw');
    const motionOrb = root.querySelector<SVGCircleElement>('.hero-sash-orb');
    const motionTrack = root.querySelector<SVGPathElement>('#hero-sash-track');

    const tl = createTimeline({
      defaults: { ease: 'out(4)' },
    });

    if (ringPaths.length > 0) {
      tl.add(
        svg.createDrawable(ringPaths),
        {
          draw: ['0 0', '0 1'],
          duration: 1400,
          delay: stagger(140),
        },
        0
      );
    }

    if (sashPaths.length > 0) {
      tl.add(
        svg.createDrawable(sashPaths),
        {
          draw: ['0 0', '0 1'],
          duration: 1550,
          delay: stagger(180),
          ease: 'inOut(3)',
        },
        120
      );
    }

    if (chars.length > 0) {
      tl.add(
        chars,
        {
          opacity: [0, 1],
          translateY: [32, 0],
          duration: 780,
          delay: stagger(55),
        },
        180
      );
    }

    if (reveals.length > 0) {
      tl.add(
        reveals,
        {
          opacity: [0, 1],
          translateY: [18, 0],
          duration: 680,
          delay: stagger(90),
        },
        420
      );
    }

    // Continuous subtle Qiankun Ring rotation
    const ringAnim = ringGroupRef.current
      ? animate(ringGroupRef.current, {
          rotate: [0, 360],
          duration: 64000,
          loop: true,
          ease: 'linear',
        })
      : null;

    // Luminous ember pearl gliding along the Hun Tian Ling silk curve
    const orbAnim =
      motionOrb && motionTrack
        ? animate(motionOrb, {
            ...svg.createMotionPath(motionTrack),
            duration: 9500,
            loop: true,
            ease: 'inOut(2)',
          })
        : null;

    // Animated stat counters with crisp settling
    const counterAnims = profile.metrics.map((m, idx) => {
      const node = countersRef.current[idx];
      if (!node) return null;
      const obj = { val: 0 };
      const finalLabel =
        m.value >= 1000 ? `${m.value.toLocaleString()}${m.suffix}` : `${m.value}${m.suffix}`;
      return animate(obj, {
        val: m.value,
        duration: 1050,
        delay: 280 + idx * 80,
        ease: 'out(3)',
        onUpdate: () => {
          const rounded = Math.round(obj.val);
          node.textContent =
            m.value >= 1000 ? `${rounded.toLocaleString()}${m.suffix}` : `${rounded}${m.suffix}`;
        },
        onComplete: () => {
          node.textContent = finalLabel;
        },
      });
    });

    return () => {
      tl.pause();
      ringAnim?.pause();
      orbAnim?.pause();
      counterAnims.forEach((a) => a?.pause());
    };
  }, [isZh]);

  // Interactive "破鼎 · Lotus Surge" Anime.js burst
  useEffect(() => {
    if (!awakened || !surgeRef.current) return;
    const rings = surgeRef.current.querySelectorAll<SVGCircleElement>('.surge-ring');
    const petals = surgeRef.current.querySelectorAll<SVGPathElement>('.surge-petal');

    animate(rings, {
      r: [24, 340],
      opacity: [0.85, 0],
      strokeWidth: [3, 0.4],
      duration: 1350,
      delay: stagger(160),
      ease: 'out(3)',
    });

    animate(petals, {
      scale: [0.4, 1.55],
      opacity: [0.9, 0],
      rotate: [0, 42],
      duration: 1200,
      delay: stagger(45),
      ease: 'out(4)',
    });
  }, [awakened]);

  const titleChars = Array.from(t(profile.name));

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Bespoke Fine-Art Ink Painting Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-nezha-ink.jpg"
          alt="Chinese ink-wash silk ribbon, golden universe ring, and sacred lotus"
          className={
            polarity === 'demon'
              ? 'h-full w-full object-cover object-right opacity-80 transition-opacity duration-700'
              : 'h-full w-full object-cover object-right opacity-22 mix-blend-multiply transition-opacity duration-700'
          }
        />
        {/* Sculpted editorial vignette so left typography always sits on clean negative space */}
        <div
          className={
            polarity === 'demon'
              ? 'absolute inset-0 bg-gradient-to-r from-[#09080A] via-[#09080A]/86 to-[#09080A]/25'
              : 'absolute inset-0 bg-gradient-to-r from-[#F6F1E7] via-[#F6F1E7]/90 to-[#F6F1E7]/35'
          }
        />
        <div
          className={
            polarity === 'demon'
              ? 'absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#09080A] to-transparent'
              : 'absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#F6F1E7] to-transparent'
          }
        />
      </div>

      {/* Precision Anime.js SVG Vector Choreography Layer */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sash-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--cinnabar)" stopOpacity="0" />
            <stop offset="35%" stopColor="var(--cinnabar)" stopOpacity="0.8" />
            <stop offset="72%" stopColor="var(--bronze)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--cinnabar)" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Subtle geometric Qiankun Ring drafting lines */}
        <g ref={ringGroupRef} style={{ transformOrigin: '1085px 380px' }}>
          <circle
            cx="1085"
            cy="380"
            r="210"
            stroke="var(--bronze)"
            strokeOpacity="0.22"
            strokeWidth="1"
            className="hero-ring-draw"
          />
          <circle
            cx="1085"
            cy="380"
            r="242"
            stroke="var(--cinnabar)"
            strokeOpacity="0.2"
            strokeWidth="0.9"
            strokeDasharray="6 10"
            className="hero-ring-draw"
          />
          <circle
            cx="1085"
            cy="380"
            r="168"
            stroke="var(--bronze)"
            strokeOpacity="0.16"
            strokeWidth="0.8"
            className="hero-ring-draw"
          />
        </g>

        {/* Hun Tian Ling flowing silk trajectory */}
        <path
          id="hero-sash-track"
          d="M-60 660 C 260 540, 480 690, 790 520 C 1020 390, 1180 210, 1500 260"
          stroke="url(#sash-stroke)"
          strokeWidth="1.6"
          className="hero-sash-draw"
        />
        <path
          d="M-40 690 C 280 580, 510 715, 825 545 C 1055 415, 1210 245, 1510 295"
          stroke="var(--bronze)"
          strokeOpacity="0.28"
          strokeWidth="0.8"
          className="hero-sash-draw"
        />

        {/* Ember pearl gliding along the silk motion path */}
        <circle
          cx="0"
          cy="0"
          r="4"
          fill="var(--bronze)"
          className="hero-sash-orb"
          opacity="0.9"
        />

        {/* Interactive Lotus Surge burst group (triggered by "破鼎 · IGNITE") */}
        <g ref={surgeRef} transform="translate(1085 380)">
          <circle
            cx="0"
            cy="0"
            r="24"
            stroke="var(--cinnabar)"
            strokeWidth="2.5"
            opacity="0"
            className="surge-ring"
          />
          <circle
            cx="0"
            cy="0"
            r="24"
            stroke="var(--bronze)"
            strokeWidth="2"
            opacity="0"
            className="surge-ring"
          />
          <circle
            cx="0"
            cy="0"
            r="24"
            stroke="var(--pearl)"
            strokeWidth="1.5"
            opacity="0"
            className="surge-ring"
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <path
              key={angle}
              d="M0 -30 C16 -80, 16 -120, 0 -160 C-16 -120, -16 -80, 0 -30 Z"
              fill="none"
              stroke="var(--cinnabar)"
              strokeWidth="1.2"
              opacity="0"
              transform={`rotate(${angle})`}
              className="surge-petal"
            />
          ))}
        </g>
      </svg>

      {/* Traditional Vertical Chinese Marginalia */}
      <aside
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 text-bronze/60 xl:flex"
      >
        <span className="h-12 w-px bg-bronze/35" />
        <p className="vertical-rl font-serif text-xs tracking-[0.42em]">
          魔童降世 · 闹海破界 · 莲火重塑
        </p>
        <span className="seal-stamp px-1 py-1.5 text-[10px]">哪吒</span>
        <span className="h-12 w-px bg-bronze/35" />
      </aside>

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Top Credential Strip */}
          <div data-hero-reveal className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="seal-stamp rounded-[2px] px-2 py-1 text-[11px]">
              {isZh ? '魔童本色' : 'NE ZHA SPIRIT'}
            </span>
            <Badge variant="bronze" className="gap-1.5 py-1">
              <ShieldCheck className="h-3 w-3" />
              <span>{isZh ? '2 项 CNVD 原创漏洞证书' : '2 CNVD Certificates'}</span>
            </Badge>
            <Badge variant="outline" className="py-1 font-mono">
              {t(profile.location)}
            </Badge>
          </div>

          {/* Calligraphy Motto */}
          <p
            data-hero-reveal
            className="mb-3 font-calligraphy text-2xl tracking-[0.18em] text-primary sm:text-3xl"
          >
            {isZh ? '我命由我不由天' : 'Master of My Own Fate'}
          </p>

          {/* Editorial Serif Display Headline */}
          <h1 className="font-serif text-5xl font-black leading-[1.08] tracking-tight text-foreground sm:text-7xl">
            <span className="sr-only">{t(profile.name)}</span>
            <span aria-hidden="true" className="inline-flex flex-wrap">
              {titleChars.map((ch, i) => (
                <span
                  key={`${ch}-${i}`}
                  data-hero-char
                  className={ch === ' ' ? 'inline-block w-3 sm:w-4' : 'inline-block'}
                >
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          {/* Role & Subtitle */}
          <p
            data-hero-reveal
            className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-bronze sm:text-sm"
          >
            {t(profile.role)}
          </p>

          <p
            data-hero-reveal
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {t(profile.subcreed)}
          </p>

          {/* Action Row */}
          <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#arsenal">
                {isZh ? '检阅哪吒法宝矩阵' : 'Inspect Ne Zha Arsenal'}
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Button>

            <Button asChild variant="bronze" size="lg">
              <a href="#nezha-shrine">
                {isZh ? '哪吒 1 & 2 精神圣殿' : 'Ne Zha 1 & 2 Sanctuary'}
              </a>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={triggerAwaken}
              className="group border-primary/40 hover:border-primary hover:bg-primary/10"
            >
              <Flame className="h-4 w-4 text-primary transition-transform group-hover:scale-110" />
              <span>{isZh ? '破鼎 · 莲火' : 'Ignite Lotus'}</span>
            </Button>

            <Button asChild variant="ghost" size="sm" className="ml-1 font-mono text-xs">
              <a href="https://github.com/NezhaCyber" target="_blank" rel="noreferrer">
                github.com/NezhaCyber
                <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
              </a>
            </Button>

            <Button asChild variant="ghost" size="sm" className="font-mono text-xs">
              <a href="https://github.com/ctkqiang" target="_blank" rel="noreferrer">
                github.com/ctkqiang
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>

          {/* Architectural Telemetry Strip */}
          <div
            data-hero-reveal
            className="mt-14 grid grid-cols-2 gap-6 border-t border-border/80 pt-7 sm:grid-cols-4"
          >
            {profile.metrics.map((metric, idx) => (
              <div key={metric.label.en} className="space-y-1">
                <span
                  ref={(el) => {
                    countersRef.current[idx] = el;
                  }}
                  className="block font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  {metric.value >= 1000
                    ? `${metric.value.toLocaleString()}${metric.suffix}`
                    : `${metric.value}${metric.suffix}`}
                </span>
                <span className="block text-xs text-muted-foreground">{t(metric.label)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
