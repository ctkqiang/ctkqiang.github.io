import { useState } from 'react';
import { ArrowUpRight, Award, ExternalLink, Shield, Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { nezhaArsenal, profile } from '@/data/portfolio';
import { useAnimeReveal } from '@/hooks/useAnimeReveal';
import type { GithubRepoStats, ProjectItem } from '@/types';
import { RelicGlyph } from '@/components/RelicGlyph';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ArsenalSectionProps {
  repoMap: Record<string, GithubRepoStats>;
  orgRepoCount: number;
}

export function ArsenalSection({ repoMap, orgRepoCount }: ArsenalSectionProps) {
  const { isZh, t } = useApp();
  const containerRef = useAnimeReveal<HTMLElement>('[data-reveal]', { staggerMs: 55 });
  const [hoverTick, setHoverTick] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const getStars = (item: ProjectItem) => {
    if (item.repoName) {
      const fullKey = `${item.owner.toLowerCase()}/${item.repoName.toLowerCase()}`;
      const liveFull = repoMap[fullKey];
      const liveShort = repoMap[item.repoName.toLowerCase()];
      const best = Math.max(
        liveFull?.stargazers_count ?? 0,
        liveShort?.stargazers_count ?? 0,
        item.starsFallback ?? 0
      );
      if (best > 0) return best;
    }
    return item.starsFallback ?? null;
  };

  const crownProject = nezhaArsenal.find((p) => p.crownPick) ?? nezhaArsenal[0];
  const otherHighlights = nezhaArsenal.filter((p) => p.id !== crownProject.id);
  const crownStars = getStars(crownProject);

  return (
    <section id="arsenal" ref={containerRef} className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div
          data-reveal
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.25em] text-bronze uppercase">
                01 / THE SACRED ARSENAL · 镇魔兵器库
              </span>
              <span className="h-px w-10 bg-bronze/40" />
            </div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {isZh ? '精选高亮 · 哪吒十二大核心兵器' : 'Highlighted Flagship Cyber Projects'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {isZh
                ? '以 PwnCamera 领衔，严选十二款最具代表性的自研硬核网络安全兵器：涵盖 ONVIF/RTSP 评估、乾坤圈扫描器、纯汇编容器引擎 capybara、蓝队 IOC 作战台 warden、16 家 SRC 与 HackerOne MCP、68 模块 Vexora、离线应急 spectre、哪吒硬件固件、wifisec 无线审计、DeauthCtrl 战术终端与 125★ 灵取证 (LQZ)。'
                : 'Led by PwnCamera (top pick), twelve hand-selected flagship security tools spanning ONVIF/RTSP auditing, QianKunQuan, Assembly Docker daemon capybara, blue-team IOC workbench warden, 16-SRC & HackerOne MCPs, 68-module Vexora, offline IR spectre, ESP firmware, wifisec, DeauthCtrl, and 125★ LQZ Android forensics.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="seal-stamp rounded-[2px] px-2.5 py-1.5 text-xs">
              {isZh ? '精选十二宝' : '12 HIGHLIGHTS'}
            </span>
          </div>
        </div>

        {/* NezhaCyber Organization Spotlight Banner */}
        <div
          data-reveal
          className="mb-8 flex flex-col justify-between gap-5 rounded-xl border border-bronze/40 bg-gradient-to-r from-card via-card to-primary/5 p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex items-start gap-4">
            <span className="seal-stamp mt-0.5 h-11 w-11 shrink-0 rounded-md text-base">
              吒
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-lg font-bold text-foreground">
                  {t(profile.orgName)}
                </span>
                <Badge variant="default">github.com/NezhaCyber</Badge>
                <Badge variant="bronze">{orgRepoCount} Org Repos</Badge>
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {isZh
                  ? '独立创立的开源网络安全研究组织：汇聚 capybara、nezha_cyber_firmware、Vexora、warden、PwnCamera、spectre、wifisec、DeauthCtrl 与 Ruby SRC/HackerOne MCP 套件。'
                  : 'Independent open-source cybersecurity organization housing capybara, Bruce-evolved hardware firmware, Vexora (68 modules), warden IOC workbench, PwnCamera, spectre, wifisec & Ruby MCP servers.'}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="bronze" size="sm">
              <a href={profile.orgUrl} target="_blank" rel="noreferrer">
                <Shield className="h-3.5 w-3.5" />
                {isZh ? '访问 NezhaCyber 组织' : 'Visit NezhaCyber Org'}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>

        {/* #1 CROWN SPOTLIGHT CARD: PwnCamera (BEST) */}
        <Card
          data-reveal
          onMouseEnter={() =>
            setHoverTick((prev) => ({
              ...prev,
              [crownProject.id]: (prev[crownProject.id] ?? 0) + 1,
            }))
          }
          onClick={() => setSelected(crownProject)}
          className="group relative mb-6 overflow-hidden border-primary/55 bg-gradient-to-br from-card via-card to-primary/8 transition-all duration-300 hover:border-bronze cursor-pointer"
        >
          <div className="h-[2.5px] w-full bg-gradient-to-r from-bronze via-primary to-bronze" />
          <CardContent className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="seal-stamp rounded-[2px] px-2 py-1 text-[11px]">
                  {isZh ? '镇宝之首 · 最佳推荐' : 'CROWN PICK · BEST'}
                </span>
                <Badge variant="default" className="gap-1">
                  <Award className="h-3 w-3" />
                  {isZh ? '主力代表作' : 'Top Flagship'}
                </Badge>
                <Badge variant="secondary">{crownProject.language}</Badge>
                {crownStars !== null && crownStars > 0 && (
                  <Badge variant="bronze" className="gap-1">
                    <Star className="h-3 w-3 fill-current" />
                    {crownStars}
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/50 bg-primary/10 text-primary">
                  {crownProject.relic && (
                    <RelicGlyph
                      type={crownProject.relic}
                      animateOnTrigger={hoverTick[crownProject.id]}
                    />
                  )}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground transition-colors group-hover:text-bronze sm:text-3xl">
                    {t(crownProject.title)}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-primary">
                    {t(crownProject.subtitle)}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                {t(crownProject.description)}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  asChild
                  size="sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <a href={crownProject.githubUrl} target="_blank" rel="noreferrer">
                    github.com/ctkqiang/PwnCamera
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <span className="font-mono text-xs text-bronze group-hover:underline">
                  {isZh ? '点击查看完整架构详情 →' : 'Click to inspect details →'}
                </span>
              </div>
            </div>

            <div className="space-y-3 rounded-lg border border-border/80 bg-background/55 p-5 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                {isZh ? '单命令行全链路能力' : 'Single-CLI End-to-End Pipeline'}
              </p>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {crownProject.highlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{t(hl)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
                {crownProject.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Remaining 11 Highlighted Projects in a Balanced 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {otherHighlights.map((item, idx) => {
            const stars = getStars(item);
            const isFullSpanTail =
              idx === otherHighlights.length - 1 && otherHighlights.length % 2 === 1;
            return (
              <Card
                key={item.id}
                data-reveal
                onMouseEnter={() =>
                  setHoverTick((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 }))
                }
                onClick={() => setSelected(item)}
                className={[
                  'group relative flex flex-col justify-between overflow-hidden border-border/80 bg-card/90 transition-all duration-300 hover:border-bronze/60 hover:-translate-y-0.5 cursor-pointer',
                  isFullSpanTail ? 'md:col-span-2' : '',
                ].join(' ')}
              >
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <CardHeader className="pb-3.5">
                  <div className="mb-3.5 flex items-start justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-bronze/30 bg-muted/70 text-bronze transition-colors duration-300 group-hover:border-primary/50 group-hover:text-primary">
                      {item.relic && (
                        <RelicGlyph
                          type={item.relic}
                          animateOnTrigger={hoverTick[item.id]}
                        />
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <Badge variant={item.owner === 'NezhaCyber' ? 'default' : 'outline'}>
                        {item.owner === 'NezhaCyber' ? 'NezhaCyber' : '@ctkqiang'}
                      </Badge>
                      <Badge variant="secondary">{item.language}</Badge>
                      {stars !== null && stars > 0 && (
                        <Badge variant="bronze" className="gap-1">
                          <Star className="h-2.5 w-2.5 fill-current" />
                          {stars}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <CardTitle className="flex items-center justify-between gap-2 text-lg text-foreground group-hover:text-bronze transition-colors">
                    <span>{t(item.title)}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </CardTitle>
                  <CardDescription className="font-mono text-xs text-primary/90">
                    {t(item.subtitle)}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t(item.description)}
                  </p>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-border/60 pt-3 font-mono text-[11px] text-muted-foreground">
                      <span>{item.metrics || item.year}</span>
                      <span className="text-bronze group-hover:underline">
                        {isZh ? '查看详情 →' : 'Inspect →'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Shadcn Dialog Inspector */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        {selected && (
          <DialogContent>
            <DialogHeader>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                {selected.relic && (
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-bronze/40 bg-muted text-primary">
                    <RelicGlyph type={selected.relic} className="h-5 w-5" />
                  </span>
                )}
                {selected.crownPick && (
                  <Badge variant="default">
                    {isZh ? '镇宝之首 · 最佳推荐' : 'BEST PICK'}
                  </Badge>
                )}
                <Badge variant={selected.owner === 'NezhaCyber' ? 'default' : 'bronze'}>
                  github.com/{selected.owner}
                </Badge>
                <Badge variant="secondary">{selected.language}</Badge>
                <Badge variant="outline">{selected.year}</Badge>
              </div>
              <DialogTitle className="text-2xl">{t(selected.title)}</DialogTitle>
              <DialogDescription className="font-mono text-xs text-bronze">
                {t(selected.subtitle)}
              </DialogDescription>
            </DialogHeader>

            <p className="mt-3 text-sm leading-relaxed text-foreground/90">
              {t(selected.description)}
            </p>

            <div className="mt-5 space-y-2 rounded-lg border border-border bg-muted/40 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-bronze">
                {isZh ? '核心架构与攻防亮点' : 'Architecture & Offensive/Defensive Highlights'}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {selected.highlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{t(hl)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {selected.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <Button asChild size="sm">
                  <a href={selected.githubUrl} target="_blank" rel="noreferrer">
                    GitHub Repo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
                {selected.liveUrl && (
                  <Button asChild variant="bronze" size="sm">
                    <a href={selected.liveUrl} target="_blank" rel="noreferrer">
                      {isZh ? '在线查看' : 'Live Demo'}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
