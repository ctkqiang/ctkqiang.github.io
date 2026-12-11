import { useEffect, useState } from 'react';
import { Flame, Globe, Menu, Search, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onOpenCommand: () => void;
}

const navLinks = [
  { id: 'arsenal', zh: '法宝矩阵', en: 'Arsenal' },
  { id: 'nezha-shrine', zh: '哪吒志', en: 'Ne Zha' },
  { id: 'security', zh: '漏洞档案', en: 'Advisories' },
  { id: 'projects', zh: '工程作品', en: 'Work' },
  { id: 'career', zh: '修行履历', en: 'Journey' },
  { id: 'skills', zh: '技能图谱', en: 'Skills' },
  { id: 'contact', zh: '联系', en: 'Contact' },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { isZh, toggleLocale, polarity, togglePolarity } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveId(navLinks[i].id);
          return;
        }
      }
      setActiveId('home');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-border/80 bg-background/85 backdrop-blur-md'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Seal Brand Mark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Home"
        >
          <span className="seal-stamp h-8 w-8 rounded-[3px] text-sm transition-transform duration-300 group-hover:scale-105">
            强
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-sm font-bold tracking-wider text-foreground">
              {isZh ? '钟智强' : 'CHENG TZE KEONG'}
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
              CTKQIANG · NEZHA
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  'relative px-3 py-1.5 text-xs font-medium tracking-wider transition-colors',
                  active
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {isZh ? item.zh : item.en}
                <span
                  className={cn(
                    'absolute inset-x-3 -bottom-0.5 h-[1.5px] bg-primary transition-transform duration-300 origin-left',
                    active ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenCommand}
            className="hidden h-8 gap-2 border-border/80 px-2.5 text-xs text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span>{isZh ? '索引' : 'Jump'}</span>
            <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </Button>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                onClick={togglePolarity}
                className={cn(
                  'h-8 gap-1.5 px-2.5 font-mono text-[11px]',
                  polarity === 'demon'
                    ? 'border-primary/40 text-primary hover:bg-primary/10'
                    : 'border-pearl/50 text-pearl hover:bg-pearl/10'
                )}
                aria-label="Toggle Demon Pill or Spirit Pearl theme"
              >
                {polarity === 'demon' ? (
                  <>
                    <Flame className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{isZh ? '魔丸' : 'Demon'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{isZh ? '灵珠' : 'Pearl'}</span>
                  </>
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {polarity === 'demon'
                ? isZh
                  ? '当前：魔丸·玄墨（点击切换灵珠·宣纸）'
                  : 'Current: Demon Pill Ink (Switch to Spirit Pearl Paper)'
                : isZh
                  ? '当前：灵珠·宣纸（点击切换魔丸·玄墨）'
                  : 'Current: Spirit Pearl Paper (Switch to Demon Pill Ink)'}
            </TooltipContent>
          </Tooltip>

          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLocale}
            className="h-8 gap-1 px-2 font-mono text-xs"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-bronze" />
            <span>{isZh ? 'EN' : '中'}</span>
          </Button>

          {/* Mobile Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="mt-6 flex items-center gap-3">
                <span className="seal-stamp h-8 w-8 rounded-[3px] text-sm">强</span>
                <div>
                  <p className="font-serif text-base font-bold">
                    {isZh ? '钟智强' : 'Cheng Tze Keong'}
                  </p>
                  <p className="font-mono text-[10px] text-muted-foreground">
                    {isZh ? '魔童降世 · 闹海破界' : 'Master of My Own Fate'}
                  </p>
                </div>
              </div>
              <div className="ink-rule my-5" />
              <div className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <SheetClose asChild key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                    >
                      <span>{isZh ? item.zh : item.en}</span>
                      <span className="font-mono text-[10px] text-muted-foreground uppercase">
                        #{item.id}
                      </span>
                    </a>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div className="h-[1.5px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-bronze via-primary to-bronze transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
