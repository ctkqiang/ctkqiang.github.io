import { ArrowUpRight, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { securityAdvisories } from '@/data/portfolio';
import { useAnimeReveal } from '@/hooks/useAnimeReveal';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function SecurityDossierSection() {
  const { isZh, t } = useApp();
  const containerRef = useAnimeReveal<HTMLElement>('[data-reveal]', { staggerMs: 75 });

  return (
    <section id="security" ref={containerRef} className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.25em] text-bronze uppercase">
                03 / SECURITY DOSSIER · 漏洞猎人档案
              </span>
              <span className="h-px w-10 bg-bronze/40" />
            </div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {isZh ? 'CNVD 认证与漏洞研究记录' : 'CNVD Certificates & Security Research'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {isZh
                ? '安全不是纸上谈兵。从数据库认证绕过到高危内存破坏链复现，坚持负责任披露与底层防御沉淀。'
                : 'Security proved in real protocols — from original database vulnerability disclosures to critical exploit-chain analysis and ISO 27001 hardening.'}
            </p>
          </div>
          <Button asChild variant="bronze" size="sm">
            <a
              href="https://www.ctkqiang.xin/bug-bounty-journal/"
              target="_blank"
              rel="noreferrer"
            >
              {isZh ? '阅读漏洞赏金日志' : 'Read Bug Bounty Journal'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>

        {/* High-authority Ledger Rows */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {securityAdvisories.map((adv, idx) => (
            <Card
              key={adv.id}
              data-reveal
              className={[
                'group border-border/80 bg-card/90 transition-colors hover:border-bronze/55',
                idx === securityAdvisories.length - 1 ? 'lg:col-span-2' : '',
              ].join(' ')}
            >
              <CardContent className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-start">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-foreground">
                      {adv.kind === 'CNVD' ? (
                        <ShieldCheck className="h-4 w-4 text-bronze" />
                      ) : (
                        <ShieldAlert className="h-4 w-4 text-primary" />
                      )}
                      {adv.code}
                    </span>
                    <Badge
                      variant={
                        adv.severity === 'CRITICAL'
                          ? 'default'
                          : adv.severity === 'CERTIFIED'
                            ? 'bronze'
                            : 'pearl'
                      }
                    >
                      {adv.severity}
                    </Badge>
                    <span className="font-mono text-xs text-muted-foreground">{adv.target}</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {t(adv.title)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {t(adv.summary)}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span className="font-mono text-xs text-muted-foreground">{adv.year}</span>
                  {adv.link && (
                    <a
                      href={adv.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-bronze hover:text-primary hover:underline"
                    >
                      PoC / Repo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
