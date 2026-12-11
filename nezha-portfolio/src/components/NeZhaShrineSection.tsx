import { useEffect, useRef, useState } from 'react';
import { animate, svg } from 'animejs';
import { Flame, Quote, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { nezhaQuotes, sacredLotusPetals } from '@/data/portfolio';
import { useAnimeReveal } from '@/hooks/useAnimeReveal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function NeZhaShrineSection() {
  const { isZh, t, polarity, setPolarity } = useApp();
  const containerRef = useAnimeReveal<HTMLElement>('[data-reveal]', { staggerMs: 85 });

  const [activePetalIdx, setActivePetalIdx] = useState(5); // Default to 裂天鼎 (Ne Zha 2 climax)
  const [quoteFilter, setQuoteFilter] = useState<'all' | 'nezha1' | 'nezha2'>('all');
  const lotusRef = useRef<SVGSVGElement | null>(null);
  const taijiRef = useRef<SVGSVGElement | null>(null);

  const activePetal = sacredLotusPetals[activePetalIdx];

  // Animate the interactive Seven-Color Sacred Lotus whenever a petal is chosen
  useEffect(() => {
    const svgEl = lotusRef.current;
    if (!svgEl) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ring = svgEl.querySelector<SVGCircleElement>('.lotus-inner-ring');
    const activeShape = svgEl.querySelector<SVGPathElement>(`[data-petal-id="${activePetal.id}"]`);

    if (ring) {
      animate(ring, {
        rotate: activePetalIdx * 51.4,
        duration: 680,
        ease: 'out(4)',
      });
    }

    if (activeShape) {
      const drawable = svg.createDrawable(activeShape);
      animate(drawable, {
        draw: ['0 0', '0 1'],
        duration: 620,
        ease: 'out(3)',
      });
    }
  }, [activePetalIdx, activePetal.id]);

  // Spin the Hun Yuan Pearl Tai Chi emblem when toggling polarity
  const handlePolarityShift = (next: 'demon' | 'pearl') => {
    setPolarity(next);
    if (taijiRef.current) {
      animate(taijiRef.current, {
        rotate: next === 'demon' ? [180, 0] : [0, 180],
        scale: [0.92, 1.06, 1],
        duration: 720,
        ease: 'out(4)',
      });
    }
  };

  const visibleQuotes = nezhaQuotes.filter((q) =>
    quoteFilter === 'all' ? true : q.film === quoteFilter
  );

  return (
    <section
      id="nezha-shrine"
      ref={containerRef}
      className="relative scroll-mt-16 overflow-hidden border-y border-border/80 bg-muted/25 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          data-reveal
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.25em] text-primary uppercase">
                02 / SPIRITUAL HOMAGE · 哪吒志
              </span>
              <span className="h-px w-10 bg-primary/50" />
            </div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {isZh
                ? '致敬《哪吒之魔童降世》与《哪吒之魔童闹海》'
                : 'A Devotion to Ne Zha (2019) & Ne Zha 2 (2025)'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {isZh
                ? '这两部作品不只是国漫巅峰，更是我过去数年写代码、做安全研究、一次次撕碎标签的精神火种。《魔童降世》教会我“不认命”，《魔童闹海》教会我“若前方无路，我便踏出一条路”。'
                : 'Both films are more than animation milestones to me — they are the emotional blueprint behind how I engineer and live. Ne Zha (2019) taught me to defy prejudice; Ne Zha 2 (2025) taught me to shatter rigged ceilings and dare to say: “I want to try.”'}
            </p>
          </div>

          {/* Interactive 混元珠 Polarity Switcher */}
          <div className="flex items-center gap-3 rounded-lg border border-border bg-card/85 p-2">
            <svg
              ref={taijiRef}
              viewBox="0 0 40 40"
              className="h-9 w-9 shrink-0"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="17" fill="none" stroke="var(--bronze)" strokeWidth="1.2" />
              <path
                d="M20 3 A17 17 0 0 1 20 37 A8.5 8.5 0 0 1 20 20 A8.5 8.5 0 0 0 20 3 Z"
                fill="var(--cinnabar)"
                fillOpacity="0.88"
              />
              <path
                d="M20 37 A17 17 0 0 1 20 3 A8.5 8.5 0 0 1 20 20 A8.5 8.5 0 0 0 20 37 Z"
                fill="var(--pearl)"
                fillOpacity="0.82"
              />
              <circle cx="20" cy="11.5" r="2.6" fill="var(--background)" />
              <circle cx="20" cy="28.5" r="2.6" fill="var(--background)" />
            </svg>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                variant={polarity === 'demon' ? 'default' : 'ghost'}
                onClick={() => handlePolarityShift('demon')}
                className="h-8 text-xs"
              >
                <Flame className="h-3.5 w-3.5" />
                {isZh ? '魔丸 · 烈焰' : 'Demon Pill'}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={polarity === 'pearl' ? 'pearl' : 'ghost'}
                onClick={() => handlePolarityShift('pearl')}
                className="h-8 text-xs"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {isZh ? '灵珠 · 沧溟' : 'Spirit Pearl'}
              </Button>
            </div>
          </div>
        </div>

        {/* Dual-Film Chronicle Tabs (shadcn Tabs) */}
        <div data-reveal>
          <Tabs defaultValue="nezha2" className="w-full">
            <TabsList className="mb-2">
              <TabsTrigger value="nezha2">
                {isZh ? '《哪吒之魔童闹海》 · 2025 破鼎' : 'Ne Zha 2 · 2025 Cauldron'}
              </TabsTrigger>
              <TabsTrigger value="nezha1">
                {isZh ? '《哪吒之魔童降世》 · 2019 破局' : 'Ne Zha · 2019 Origin'}
              </TabsTrigger>
            </TabsList>

            {/* NE ZHA 2 CHRONICLE */}
            <TabsContent value="nezha2">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="relative overflow-hidden rounded-xl border border-bronze/35 bg-card lg:col-span-7">
                  <img
                    src="/images/shrine-naohai-2.jpg"
                    alt="Bronze cauldron shattering amid crimson fire, ocean waves, and sacred lotus"
                    className="h-full min-h-[300px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09080A] via-[#09080A]/25 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-[#F2ECE1]">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant="default" className="bg-[#09080A]/75 backdrop-blur-xs">
                        2025 · IMAX EPIC
                      </Badge>
                      <Badge variant="bronze" className="bg-[#09080A]/75 backdrop-blur-xs">
                        天元鼎 · 七色宝莲
                      </Badge>
                    </div>
                    <p className="font-calligraphy text-2xl sm:text-3xl tracking-wider">
                      若前方无路，我便踏出一条路；若天理不容，我便逆转这乾坤！
                    </p>
                  </div>
                </div>

                <Card className="flex flex-col justify-between border-bronze/30 bg-card/95 lg:col-span-5">
                  <CardContent className="space-y-5 p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="seal-stamp px-2 py-1 text-xs">魔童闹海</span>
                      <span className="font-mono text-xs text-muted-foreground">CHAPTER II · 2025</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      {isZh
                        ? '从反抗偏见，到击碎虚伪的秩序'
                        : 'From Defying Prejudice to Shattering Rigged Systems'}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {isZh
                        ? '如果说第一部是孤身对抗世人的偏见，《哪吒2》最让我热血沸腾的，是哪吒与敖丙在天元鼎中以肉身硬抗穿心咒、在七色宝莲里重塑筋骨，最终和龙族、海底妖族并肩撕裂那座名为“规则”的青铜巨鼎。'
                        : 'Where the first film fought personal stigma, Ne Zha 2 moved me to tears by scaling that defiance up to a broken order itself — enduring the Heart-Piercing Curse, reborn through the Seven-Color Lotus, and shattering the colossal Tian Yuan Cauldron.'}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {isZh
                        ? '写代码和做安全研究何尝不是如此？黑盒协议、性能天花板、厂商以为坚不可摧的防线——每次遇到看起来无解的系统，脑海里都会响起那句：“难道你还想改变这世界？—— 我想试试！”'
                        : 'That exact spirit drives my work in systems and security. Whenever an opaque binary, a throughput wall, or an “unbreakable” database looks impossible, one line echoes back: “Do you really think you can change the world? — I want to try!”'}
                    </p>

                    <div className="grid grid-cols-3 gap-3 border-t border-border pt-4 font-mono text-xs">
                      <div>
                        <p className="text-bronze">破鼎</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {isZh ? '打破系统天花板' : 'Break Ceilings'}
                        </p>
                      </div>
                      <div>
                        <p className="text-primary">重塑</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {isZh ? '莲火重构架构' : 'Reborn Architecture'}
                        </p>
                      </div>
                      <div>
                        <p className="text-pearl">并肩</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {isZh ? '攻防双魂一体' : 'Red + Blue Unity'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* NE ZHA 1 CHRONICLE */}
            <TabsContent value="nezha1">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="relative overflow-hidden rounded-xl border border-bronze/35 bg-card lg:col-span-7">
                  <img
                    src="/images/shrine-motong-1.jpg"
                    alt="Tai Chi ink painting of vermilion demon flame and cerulean frost dragon mist embracing a golden lotus"
                    className="h-full min-h-[300px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09080A] via-[#09080A]/25 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-[#F2ECE1]">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant="default" className="bg-[#09080A]/75 backdrop-blur-xs">
                        2019 · ORIGIN
                      </Badge>
                      <Badge variant="pearl" className="bg-[#09080A]/75 backdrop-blur-xs">
                        魔丸 · 灵珠
                      </Badge>
                    </div>
                    <p className="font-calligraphy text-2xl sm:text-3xl tracking-wider">
                      我命由我不由天，是魔是仙，我自己说了才算！
                    </p>
                  </div>
                </div>

                <Card className="flex flex-col justify-between border-bronze/30 bg-card/95 lg:col-span-5">
                  <CardContent className="space-y-5 p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="seal-stamp px-2 py-1 text-xs">魔童降世</span>
                      <span className="font-mono text-xs text-muted-foreground">CHAPTER I · 2019</span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      {isZh
                        ? '撕碎标签，以代码重写自己的天命'
                        : 'Tearing Off Labels, Rewriting Destiny in Code'}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {isZh
                        ? '2019 年初见《魔童降世》，我刚刚完成从武装保安转行软件工程师不久。申公豹那句“人心中的成见是一座大山”让我沉默良久——非科班出身、学历质疑、行业偏见，每一重都真实存在。'
                        : 'When Birth of the Demon Child premiered in 2019, I had only recently transitioned from armed security into full-time software engineering. Every word about the “mountain of prejudice” felt painfully real.'}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {isZh
                        ? '但哪吒没有向偏见低头，而是在山河社稷图中拼命修炼、在天雷降临前守护陈塘关。那之后，我一头扎进 Erlang、C/C++、Rust、AI 与网络安全，把每一件核心工具都冠以哪吒之名，提醒自己永远不要向既定命运妥协。'
                        : 'Ne Zha never bowed to prejudice — he trained relentlessly inside the sacred scroll and stood firm against lightning. Since then, I poured that conviction into C, Erlang, Rust, Go, and cybersecurity, naming my finest tools after his legend.'}
                    </p>

                    <div className="grid grid-cols-3 gap-3 border-t border-border pt-4 font-mono text-xs">
                      <div>
                        <p className="text-primary">破局</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {isZh ? '跨越出身成见' : 'Defy Labels'}
                        </p>
                      </div>
                      <div>
                        <p className="text-bronze">苦修</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {isZh ? '十二年技术沉淀' : '12-Yr Craft'}
                        </p>
                      </div>
                      <div>
                        <p className="text-pearl">守护</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {isZh ? '负责任漏洞披露' : 'Ethical Defense'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Interactive Seven-Color Sacred Lotus (七色宝莲 · Anime.js Sculpture) */}
        <div
          data-reveal
          className="mt-12 grid grid-cols-1 items-center gap-8 rounded-xl border border-bronze/30 bg-card/85 p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-bronze">
              {isZh ? '交互式 · 七色宝莲（点击花瓣）' : 'INTERACTIVE · SEVEN-COLOR LOTUS'}
            </p>
            <svg
              ref={lotusRef}
              viewBox="-160 -160 320 320"
              className="h-72 w-72 sm:h-80 sm:w-80 select-none"
              role="img"
              aria-label="Interactive Seven-Color Sacred Lotus"
            >
              {/* Outer Qiankun Ring */}
              <circle
                cx="0"
                cy="0"
                r="142"
                fill="none"
                stroke="var(--bronze)"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
              <circle
                cx="0"
                cy="0"
                r="128"
                fill="none"
                stroke="var(--border)"
                strokeDasharray="3 5"
                strokeWidth="1"
              />

              {/* 7 Interactive Petals */}
              {sacredLotusPetals.map((petal, idx) => {
                const angle = (idx * 360) / 7 - 90;
                const rad = (angle * Math.PI) / 180;
                const isSelected = idx === activePetalIdx;
                const tx = Math.cos(rad) * (isSelected ? 10 : 0);
                const ty = Math.sin(rad) * (isSelected ? 10 : 0);
                const lx = Math.cos(rad) * 86;
                const ly = Math.sin(rad) * 86;

                return (
                  <g
                    key={petal.id}
                    onClick={() => setActivePetalIdx(idx)}
                    onMouseEnter={() => setActivePetalIdx(idx)}
                    className="cursor-pointer transition-transform duration-300"
                    style={{ transform: `translate(${tx}px, ${ty}px)` }}
                  >
                    <path
                      data-petal-id={petal.id}
                      d="M0 -18 C 28 -44, 30 -96, 0 -132 C -30 -96, -28 -44, 0 -18 Z"
                      transform={`rotate(${angle + 90})`}
                      fill={isSelected ? petal.accent : 'var(--muted)'}
                      fillOpacity={isSelected ? 0.24 : 0.45}
                      stroke={isSelected ? petal.accent : 'var(--bronze)'}
                      strokeOpacity={isSelected ? 1 : 0.4}
                      strokeWidth={isSelected ? 2 : 1.1}
                    />
                    <text
                      x={lx}
                      y={ly + 5}
                      textAnchor="middle"
                      className="pointer-events-none font-serif text-sm font-bold"
                      fill={isSelected ? 'var(--foreground)' : 'var(--muted-foreground)'}
                    >
                      {petal.kanji}
                    </text>
                  </g>
                );
              })}

              {/* Inner Rotating Seal */}
              <circle
                cx="0"
                cy="0"
                r="28"
                fill="var(--card)"
                stroke="var(--bronze)"
                strokeWidth="1.4"
                strokeDasharray="6 4"
                className="lotus-inner-ring"
              />
              <text
                x="0"
                y="6"
                textAnchor="middle"
                className="font-serif text-base font-bold"
                fill="var(--cinnabar)"
              >
                {activePetal.kanji}
              </text>
            </svg>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">
                {isZh ? `七色宝莲 · 第 ${activePetal.id} 瓣` : `PETAL 0${activePetal.id} / 07`}
              </Badge>
              <Badge variant="bronze">{t(activePetal.filmRef)}</Badge>
            </div>
            <h3 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
              {t(activePetal.title)}
            </h3>
            <p className="text-base leading-relaxed text-muted-foreground">
              {t(activePetal.story)}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {sacredLotusPetals.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePetalIdx(idx)}
                  className={cn(
                    'rounded-md border px-3 py-1.5 font-serif text-xs transition-all cursor-pointer',
                    idx === activePetalIdx
                      ? 'border-primary bg-primary/15 text-foreground font-semibold'
                      : 'border-border bg-transparent text-muted-foreground hover:border-bronze/50 hover:text-foreground'
                  )}
                >
                  {p.kanji} · {isZh ? p.title.zh.split('·')[0].trim() : p.title.en.split('·')[0].trim()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Iconic Dialogue Archive (哪吒 1 & 2 燃魂台词志) */}
        <div data-reveal className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Quote className="h-4 w-4 text-primary" />
              <h3 className="font-serif text-xl font-bold text-foreground">
                {isZh ? '铭心台词 · 两部电影的六道火印' : 'Lines Engraved in Fire'}
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              {(['all', 'nezha2', 'nezha1'] as const).map((f) => (
                <Button
                  key={f}
                  type="button"
                  size="sm"
                  variant={quoteFilter === f ? 'bronze' : 'ghost'}
                  onClick={() => setQuoteFilter(f)}
                  className="h-7 px-2.5 text-xs"
                >
                  {f === 'all'
                    ? isZh
                      ? '全部'
                      : 'All'
                    : f === 'nezha2'
                      ? isZh
                        ? '哪吒2 · 魔童闹海'
                        : 'Ne Zha 2'
                      : isZh
                        ? '哪吒1 · 魔童降世'
                        : 'Ne Zha 1'}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleQuotes.map((q) => (
              <Card
                key={q.id}
                className="flex flex-col justify-between border-border/80 bg-card/85 transition-colors hover:border-bronze/50"
              >
                <CardContent className="flex h-full flex-col justify-between space-y-4 p-6">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <Badge variant={q.polarity === 'demon' ? 'default' : 'pearl'}>
                        {q.film === 'nezha2' ? '哪吒2 · 2025' : '哪吒1 · 2019'}
                      </Badge>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {t(q.speaker)}
                      </span>
                    </div>
                    <blockquote className="font-serif text-lg font-bold leading-snug text-foreground">
                      “{isZh ? q.zh : q.en}”
                    </blockquote>
                    {isZh && (
                      <p className="mt-1.5 font-mono text-[11px] text-muted-foreground/80">
                        {q.en}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 border-t border-border/70 pt-3 text-xs leading-relaxed">
                    <p className="text-muted-foreground">{t(q.context)}</p>
                    <p className="text-bronze/95">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
                        {isZh ? '工程共鸣 · ' : 'ECHO · '}
                      </span>
                      {t(q.resonance)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
