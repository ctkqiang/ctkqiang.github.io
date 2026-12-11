import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Search, Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { allProjects, profile, vaultProjects } from '@/data/portfolio';
import { useAnimeReveal } from '@/hooks/useAnimeReveal';
import type { GithubRepoStats, ProjectItem } from '@/types';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

interface ProjectsSectionProps {
  repoMap: Record<string, GithubRepoStats>;
  totalStars: number | null;
  repoCount: number | null;
}

const categories = [
  { id: 'all', zh: '全部兵器', en: 'All' },
  { id: 'org', zh: 'NezhaCyber 组织', en: 'NezhaCyber Org' },
  { id: 'redteam', zh: '红队 / 渗透 / C2', en: 'Red Team & C2' },
  { id: 'blueteam', zh: '蓝队 / EDR / 云安全', en: 'Blue Team & EDR' },
  { id: 'osint-mcp', zh: '取证 / OSINT / MCP', en: 'DFIR, OSINT & MCP' },
  { id: 'hardware-mobile', zh: '硬件 / 无线 / 移动', en: 'Hardware & Mobile' },
  { id: 'systems-ai', zh: '底层系统 / AI', en: 'Systems & AI' },
] as const;

export function ProjectsSection({ repoMap, totalStars, repoCount }: ProjectsSectionProps) {
  const { isZh, t } = useApp();
  const containerRef = useAnimeReveal<HTMLElement>('[data-reveal]', { staggerMs: 50 });
  const [filter, setFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const getStars = (p: ProjectItem) => {
    if (p.repoName) {
      const fullKey = `${p.owner.toLowerCase()}/${p.repoName.toLowerCase()}`;
      const liveFull = repoMap[fullKey];
      const liveShort = repoMap[p.repoName.toLowerCase()];
      const best = Math.max(
        liveFull?.stargazers_count ?? 0,
        liveShort?.stargazers_count ?? 0,
        p.starsFallback ?? 0
      );
      if (best > 0) return best;
    }
    return p.starsFallback ?? null;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const source = filter === 'all' && !q ? [...vaultProjects, ...allProjects.filter((p) => p.featured)] : allProjects;
    return source.filter((p) => {
      const catMatch =
        filter === 'all'
          ? true
          : filter === 'org'
            ? p.owner === 'NezhaCyber'
            : p.category === filter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.zh.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.subtitle.zh.toLowerCase().includes(q) ||
        p.subtitle.en.toLowerCase().includes(q) ||
        p.description.zh.toLowerCase().includes(q) ||
        p.description.en.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.owner.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  const shouldClamp = filter === 'all' && !query.trim() && !expanded && filtered.length > 12;
  const visibleItems = shouldClamp ? filtered.slice(0, 12) : filtered;

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative scroll-mt-16 border-t border-border/80 bg-muted/20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.25em] text-bronze uppercase">
                04 / COMPLETE CYBER ARMORY · 全量兵器与工程库
              </span>
              <span className="h-px w-10 bg-bronze/40" />
            </div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {isZh ? '个人与 NezhaCyber 全栈安全作品库' : 'Complete Cyber Armory & Systems Vault'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {isZh
                ? '完整收录 github.com/ctkqiang 与 github.com/NezhaCyber 旗下最硬核的红队渗透、C2 链路、蓝队 EDR/SIEM、蜜罐、AI/RAG 攻防、取证 OSINT、硬件固件与底层系统项目。'
                : 'Curated index spanning both github.com/ctkqiang and github.com/NezhaCyber — red-team consoles, C2 research, C23/Android EDR, active SIEMs, honeypots, RAG/LLM security, DFIR, firmware, and bare-metal systems.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <Badge variant="default" className="py-1">
              {allProjects.length} {isZh ? '项硬核收录' : 'Featured Projects'}
            </Badge>
            {repoCount !== null && (
              <Badge variant="outline" className="py-1">
                500+ {isZh ? '总仓库' : 'Total Repos'}
              </Badge>
            )}
            {totalStars !== null && (
              <Badge variant="bronze" className="gap-1 py-1">
                <Star className="h-3 w-3 fill-current" />
                {totalStars}+ Live Stars
              </Badge>
            )}
          </div>
        </div>

        {/* Category Filter + Instant Search */}
        <div
          data-reveal
          className="mb-8 flex flex-col justify-between gap-4 xl:flex-row xl:items-center"
        >
          <Tabs
            value={filter}
            onValueChange={(v) => {
              setFilter(v);
              setExpanded(false);
            }}
          >
            <TabsList>
              {categories.map((cat) => (
                <TabsTrigger key={cat.id} value={cat.id}>
                  {isZh ? cat.zh : cat.en}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="relative w-full xl:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isZh
                  ? '检索项目 / 语言（如 Assembly, C23, MCP）'
                  : 'Filter by name, lang (Rust, C23, MCP)...'
              }
              className="h-9 w-full rounded-md border border-border bg-card pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-bronze focus:outline-none"
            />
          </div>
        </div>

        {/* Project Grid */}
        {visibleItems.length === 0 ? (
          <div className="rounded-xl border border-border bg-card/60 p-10 text-center text-sm text-muted-foreground">
            {isZh ? '没有匹配的兵器，试试清空关键词或切换分类。' : 'No matching repositories found.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const stars = getStars(item);
              return (
                <Card
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className="group flex flex-col justify-between border-border/80 bg-card/90 transition-all duration-300 hover:border-bronze/60 hover:-translate-y-0.5 cursor-pointer"
                >
                  <CardHeader className="pb-3">
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Badge variant={item.owner === 'NezhaCyber' ? 'default' : 'outline'}>
                          {item.owner === 'NezhaCyber' ? 'NezhaCyber' : '@ctkqiang'}
                        </Badge>
                        <Badge variant="secondary">{item.language}</Badge>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {stars !== null && stars > 0 && (
                          <Badge variant="bronze" className="gap-1">
                            <Star className="h-2.5 w-2.5 fill-current" />
                            {stars}
                          </Badge>
                        )}
                        <span>{item.year}</span>
                      </div>
                    </div>
                    <CardTitle className="flex items-center justify-between gap-2 text-base font-bold group-hover:text-bronze transition-colors">
                      <span>{t(item.title)}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                    </CardTitle>
                    <CardDescription className="font-mono text-[11px] text-primary/85">
                      {t(item.subtitle)}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {t(item.description)}
                    </p>
                    <div className="flex flex-wrap gap-1.5 border-t border-border/60 pt-3">
                      {item.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Expand / GitHub Footer Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6">
          <div>
            {filter === 'all' && !query.trim() && filtered.length > 12 && (
              <Button
                type="button"
                variant="bronze"
                size="sm"
                onClick={() => setExpanded((v) => !v)}
              >
                {expanded ? (
                  <>
                    <ChevronUp className="h-4 w-4" />
                    {isZh ? '收起部分项目' : 'Show Fewer'}
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" />
                    {isZh
                      ? `展开全部 ${filtered.length} 款硬核安全与工程项目`
                      : `Show All ${filtered.length} Cyber & Engineering Projects`}
                  </>
                )}
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="outline" size="sm">
              <a href={profile.orgUrl} target="_blank" rel="noreferrer">
                github.com/NezhaCyber
                <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                github.com/ctkqiang
                <ArrowUpRight className="h-3.5 w-3.5 text-bronze" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Project Inspector Dialog */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        {selected && (
          <DialogContent>
            <DialogHeader>
              <div className="mb-2 flex flex-wrap items-center gap-2">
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
                {isZh ? '工程成果与实战能力' : 'Engineering & Security Highlights'}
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
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
                {selected.liveUrl && (
                  <Button asChild variant="bronze" size="sm">
                    <a href={selected.liveUrl} target="_blank" rel="noreferrer">
                      {isZh ? '在线查看' : 'Live Site'}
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
