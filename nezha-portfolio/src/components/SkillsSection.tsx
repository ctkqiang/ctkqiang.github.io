import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { useApp } from '@/context/AppContext';
import { skillGroups } from '@/data/portfolio';
import { useAnimeReveal } from '@/hooks/useAnimeReveal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export function SkillsSection() {
  const { isZh, t } = useApp();
  const containerRef = useAnimeReveal<HTMLElement>('[data-reveal]', { staggerMs: 70 });
  const [activeTab, setActiveTab] = useState(skillGroups[0].id);
  const barsScopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scope = barsScopeRef.current;
    if (!scope) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bars = scope.querySelectorAll<HTMLElement>('[data-skill-bar]');
    if (bars.length === 0) return;

    if (prefersReduced) {
      bars.forEach((b) => {
        b.style.transform = `scaleX(${Number(b.dataset.level || 0) / 100})`;
      });
      return;
    }

    animate(bars, {
      scaleX: (_el, _i) => [0, Number((_el as HTMLElement).dataset.level || 0) / 100],
      duration: 850,
      delay: stagger(65),
      ease: 'out(4)',
    });
  }, [activeTab]);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative scroll-mt-16 border-t border-border/80 bg-muted/20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mb-10 max-w-2xl">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.25em] text-bronze uppercase">
              06 / TECHNICAL MASTERY · 三头六臂
            </span>
            <span className="h-px w-10 bg-bronze/40" />
          </div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {isZh ? '多栈纵深 · 技术图谱' : 'Full-Spectrum Engineering Matrix'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {isZh
              ? '上至云原生与大模型 Agent 编排，下至 C、Rust、x86_64 汇编与 BLE 硬件协议。悬停任意技术项可查看真实实战背景。'
              : 'From cloud-native governance and LLM orchestration down to pure C, Rust, x86_64 assembly, and BLE silicon.'}
          </p>
        </div>

        <div data-reveal ref={barsScopeRef}>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              {skillGroups.map((g) => (
                <TabsTrigger key={g.id} value={g.id}>
                  {t(g.name)}
                </TabsTrigger>
              ))}
            </TabsList>

            {skillGroups.map((group) => (
              <TabsContent key={group.id} value={group.id}>
                <Card className="border-border/80 bg-card/90">
                  <CardContent className="p-6 sm:p-8">
                    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border/70 pb-4">
                      <h3 className="font-serif text-xl font-bold text-foreground">
                        {t(group.name)}
                      </h3>
                      <span className="font-mono text-xs text-bronze">{t(group.tagline)}</span>
                    </div>

                    <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                      {group.skills.map((skill) => (
                        <Tooltip key={skill.name}>
                          <TooltipTrigger asChild>
                            <div className="group space-y-2 cursor-default">
                              <div className="flex items-baseline justify-between gap-3">
                                <span className="text-sm font-medium text-foreground group-hover:text-bronze transition-colors">
                                  {skill.name}
                                </span>
                                <span className="font-mono text-xs text-muted-foreground">
                                  {skill.level}%
                                </span>
                              </div>
                              <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-border/80">
                                <div
                                  data-skill-bar
                                  data-level={skill.level}
                                  className="h-full w-full origin-left bg-gradient-to-r from-bronze via-primary to-bronze"
                                  style={{ transform: 'scaleX(0)' }}
                                />
                              </div>
                              <p className="text-xs text-muted-foreground">{t(skill.note)}</p>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>{t(skill.note)}</TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
