import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Flame, Search, Shield, Sparkles, Terminal } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { allProjects, securityAdvisories } from '@/data/portfolio';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { isZh, t, togglePolarity, toggleLocale, triggerAwaken } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  const sections = useMemo(
    () => [
      { id: 'arsenal', label: isZh ? '哪吒法宝安全矩阵' : 'Ne Zha Sacred Arsenal' },
      { id: 'nezha-shrine', label: isZh ? '致敬《哪吒1 & 哪吒2》精神圣殿' : 'Ne Zha 1 & 2 Tribute Sanctuary' },
      { id: 'security', label: isZh ? '漏洞猎人档案 (CNVD & 漏洞研究)' : 'CNVD & Security Research Dossier' },
      { id: 'projects', label: isZh ? '全栈与底层工程作品集' : 'Engineering Portfolio' },
      { id: 'career', label: isZh ? '12年修行履历时间轴' : '12-Year Career Journey' },
      { id: 'skills', label: isZh ? '三头六臂技术图谱' : 'Technical Skills Matrix' },
      { id: 'contact', label: isZh ? '结缘同行与联系方式' : 'Connect & Contact' },
    ],
    [isZh]
  );

  const q = query.trim().toLowerCase();

  const filteredSections = sections.filter((s) => s.label.toLowerCase().includes(q));
  const filteredProjects = allProjects
    .filter(
      (p) =>
        t(p.title).toLowerCase().includes(q) ||
        t(p.subtitle).toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.owner.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
    )
    .slice(0, 8);

  const filteredCves = securityAdvisories.filter(
    (c) => c.code.toLowerCase().includes(q) || c.target.toLowerCase().includes(q)
  );

  const jumpTo = (id: string) => {
    onOpenChange(false);
    setQuery('');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{isZh ? '乾坤索引面板' : 'Quick Command Palette'}</DialogTitle>
          <DialogDescription>
            {isZh ? '快速跳转章节、项目与漏洞档案' : 'Jump to sections, projects, or advisories'}
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2.5 border-b border-border px-4 py-3.5">
          <Search className="h-4 w-4 text-bronze" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isZh
                ? '搜索法宝、项目、CNVD 或章节（例：乾坤圈、Go、CNVD）...'
                : 'Search relics, projects, CNVD, or sections...'
            }
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {/* Quick Actions */}
          <div>
            <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {isZh ? '快捷令符' : 'Quick Rituals'}
            </p>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  triggerAwaken();
                }}
                className="flex items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-medium text-primary hover:bg-primary/20 cursor-pointer"
              >
                <Flame className="h-3.5 w-3.5" />
                {isZh ? '触发·破鼎莲火' : 'Ignite Lotus Surge'}
              </button>
              <button
                type="button"
                onClick={() => {
                  togglePolarity();
                  onOpenChange(false);
                }}
                className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs text-foreground hover:bg-accent cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-bronze" />
                {isZh ? '切换 魔丸/灵珠' : 'Switch Demon/Pearl'}
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleLocale();
                  onOpenChange(false);
                }}
                className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs text-foreground hover:bg-accent cursor-pointer"
              >
                <Terminal className="h-3.5 w-3.5 text-pearl" />
                {isZh ? 'Switch to English' : '切换中文界面'}
              </button>
            </div>
          </div>

          {filteredSections.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {isZh ? '篇章导航' : 'Sections'}
              </p>
              <div className="space-y-0.5">
                {filteredSections.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpTo(s.id)}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-accent cursor-pointer"
                  >
                    <span>{s.label}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">#{s.id}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {isZh ? '法宝与工程项目' : 'Projects & Relics'}
              </p>
              <div className="space-y-0.5">
                {filteredProjects.map((p) => (
                  <a
                    key={p.id}
                    href={p.githubUrl || p.liveUrl || '#projects'}
                    target={p.githubUrl || p.liveUrl ? '_blank' : undefined}
                    rel="noreferrer"
                    onClick={() => onOpenChange(false)}
                    className="flex items-center justify-between rounded-md px-3 py-2 text-sm text-foreground hover:bg-accent"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium">{t(p.title)}</p>
                      <p className="truncate text-xs text-muted-foreground">{t(p.subtitle)}</p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-bronze" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {filteredCves.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {isZh ? '安全认证' : 'Advisories'}
              </p>
              <div className="space-y-0.5">
                {filteredCves.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => jumpTo('security')}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs hover:bg-accent cursor-pointer"
                  >
                    <span className="flex items-center gap-2 font-mono text-foreground">
                      <Shield className="h-3.5 w-3.5 text-primary" />
                      {c.code}
                    </span>
                    <Badge variant="bronze">{c.target}</Badge>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
