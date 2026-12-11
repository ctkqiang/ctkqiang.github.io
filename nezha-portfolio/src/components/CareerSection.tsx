import { useEffect, useRef } from 'react';
import { animate, svg } from 'animejs';
import { useApp } from '@/context/AppContext';
import { careerMilestones, profile } from '@/data/portfolio';
import { useAnimeReveal } from '@/hooks/useAnimeReveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

export function CareerSection() {
  const { isZh, t } = useApp();
  const containerRef = useAnimeReveal<HTMLElement>('[data-reveal]', { staggerMs: 80 });
  const spineRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    const line = spineRef.current;
    if (!line) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          const drawable = svg.createDrawable(line);
          animate(drawable, {
            draw: ['0 0', '0 1'],
            duration: 1500,
            ease: 'out(3)',
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(line);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="career" ref={containerRef} className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Bio Column */}
          <div data-reveal className="space-y-6 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.25em] text-bronze uppercase">
                05 / THE PATH FORGED
              </span>
              <span className="h-px w-8 bg-bronze/40" />
            </div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {isZh ? '十二年修行之路' : '12 Years Forged From Scratch'}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{t(profile.bio)}</p>

            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
              <p className="font-calligraphy text-xl text-primary">
                “人心中的成见是一座大山”
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {isZh
                  ? '从 2014 年的一线武装安保起步，到如今的 CNVD 原创漏洞研究者与金融高并发架构师——每一步都是自己硬踏出来的路。'
                  : 'From an armed security officer in 2014 to a CNVD vulnerability researcher and financial systems architect — every single rung was earned by hand.'}
              </p>
            </div>
          </div>

          {/* Ink Spine + Shadcn Accordion Chronicles */}
          <div className="relative pl-6 sm:pl-10 lg:col-span-8">
            <svg
              className="pointer-events-none absolute left-1.5 top-3 h-[calc(100%-24px)] w-2 sm:left-3"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                ref={spineRef}
                x1="4"
                y1="0"
                x2="4"
                y2="100%"
                stroke="var(--bronze)"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
            </svg>

            <Accordion
              type="multiple"
              defaultValue={careerMilestones.map((m) => m.id)}
              className="space-y-4"
            >
              {careerMilestones.map((m) => (
                <AccordionItem
                  key={m.id}
                  value={m.id}
                  data-reveal
                  className="relative rounded-xl border border-border/80 bg-card/85 px-5 transition-colors hover:border-bronze/50"
                >
                  {/* Node dot on ink spine */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] top-6 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background sm:-left-[33px]"
                  />

                  <AccordionTrigger className="py-5 hover:no-underline">
                    <div className="flex w-full flex-col gap-2 pr-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] text-primary">
                            {t(m.chapter)}
                          </span>
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {m.period}
                          </span>
                        </div>
                        <p className="font-serif text-lg font-bold text-foreground">
                          {t(m.company)} ·{' '}
                          <span className="font-normal text-muted-foreground">{t(m.role)}</span>
                        </p>
                      </div>
                      <Badge variant="bronze" className="self-start sm:self-center">
                        {m.impactMetric}
                      </Badge>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="pb-5">
                    <p className="mb-4 text-sm text-foreground/90">{t(m.summary)}</p>
                    <ul className="mb-4 space-y-2 text-sm text-muted-foreground">
                      {m.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-bronze" />
                          <span>{t(ach)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {m.stack.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
