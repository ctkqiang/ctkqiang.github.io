import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
  QrCode,
  Shield,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { profile, writings } from '@/data/portfolio';
import { useAnimeReveal } from '@/hooks/useAnimeReveal';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export function ContactFooterSection() {
  const { isZh, t } = useApp();
  const containerRef = useAnimeReveal<HTMLDivElement>('[data-reveal]', { staggerMs: 70 });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const contactItems = [
    { key: 'email', label: isZh ? '常用邮箱' : 'Primary Email', value: profile.email },
    { key: 'ding', label: isZh ? '钉钉 / 商务邮箱' : 'Business / DingTalk', value: profile.dingtalkEmail },
    { key: 'wechat', label: isZh ? '微信 WeChat' : 'WeChat ID', value: profile.wechat },
    { key: 'qq', label: 'QQ', value: profile.qq },
  ];

  return (
    <div ref={containerRef}>
      {/* Field Notes / Writings Strip */}
      <section className="relative border-t border-border/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="mb-10 flex items-end justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.25em] text-bronze uppercase">
                  07 / FIELD NOTES · 技术手记
                </span>
                <span className="h-px w-8 bg-bronze/40" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
                {isZh ? '安全手记与工程沉思' : 'Writing & Field Notes'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {writings.map((post) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                data-reveal
                className="group block"
              >
                <Card className="h-full border-border/80 bg-card/85 transition-all duration-300 group-hover:border-bronze/60 group-hover:-translate-y-0.5">
                  <CardContent className="flex h-full flex-col justify-between space-y-4 p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                        <Badge variant="outline">{t(post.tag)}</Badge>
                        <span>{post.date}</span>
                      </div>
                      <h3 className="font-serif text-lg font-bold leading-snug text-foreground group-hover:text-bronze transition-colors">
                        {t(post.title)}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {t(post.excerpt)}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-primary">
                      {isZh ? '阅读全文' : 'Read entry'}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Resumes */}
      <section
        id="contact"
        className="relative scroll-mt-16 border-t border-border/80 bg-muted/25 py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div data-reveal className="space-y-5 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.25em] text-primary uppercase">
                  08 / CONNECT · 结缘同行
                </span>
                <span className="h-px w-8 bg-primary/50" />
              </div>
              <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-foreground text-balance sm:text-4xl">
                {isZh ? '一起破局，聊聊硬核技术' : 'Let’s Build & Break Things'}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {isZh
                  ? '无论是高并发后端重构、授权红队渗透与安全治理、开源项目协作，或者单纯想聊聊《哪吒之魔童闹海》，随时来信。'
                  : 'Open to high-concurrency architecture consulting, authorized security assessments, open-source collaboration — or talking about Ne Zha 2.'}
              </p>

              {/* Primary Actions */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg">
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="h-4 w-4" />
                    {isZh ? '发送邮件' : 'Email Me'}
                  </a>
                </Button>

                <Button asChild variant="bronze" size="lg">
                  <a href={profile.orgUrl} target="_blank" rel="noreferrer">
                    <Shield className="h-4 w-4" />
                    NezhaCyber Org
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>

                <Button asChild variant="outline" size="lg">
                  <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                    GitHub @ctkqiang
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Direct Channels + WeChat QR Dialog */}
            <div data-reveal className="space-y-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {contactItems.map((item) => {
                  const isCopied = copiedKey === item.key;
                  return (
                    <Card
                      key={item.key}
                      className="border-border/80 bg-card/90 transition-colors hover:border-bronze/55"
                    >
                      <CardContent className="flex items-center justify-between gap-3 p-4">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {item.label}
                          </p>
                          <p className="mt-1 truncate font-mono text-sm font-medium text-foreground">
                            {item.value}
                          </p>
                        </div>
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          onClick={() => copyValue(item.key, item.value)}
                          aria-label={`Copy ${item.label}`}
                        >
                          {isCopied ? (
                            <Check className="h-4 w-4 text-bronze" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Social Links + WeChat QR Trigger */}
              <Card className="border-border/80 bg-card/90">
                <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {profile.socials.map((s) => (
                      <Button key={s.name} asChild variant="outline" size="sm">
                        <a href={s.url} target="_blank" rel="noreferrer">
                          {s.name}
                          <ArrowUpRight className="h-3 w-3 text-bronze" />
                        </a>
                      </Button>
                    ))}
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="bronze" size="sm">
                        <QrCode className="h-3.5 w-3.5" />
                        {isZh ? '微信二维码' : 'WeChat QR'}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm text-center">
                      <DialogHeader className="items-center pr-0 text-center">
                        <DialogTitle className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-primary" />
                          {isZh ? '微信联系 · ctkqiang' : 'WeChat · ctkqiang'}
                        </DialogTitle>
                        <DialogDescription>
                          {isZh ? '扫码添加微信，备注技术交流或合作事项' : 'Scan to connect on WeChat'}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="mt-4 overflow-hidden rounded-lg border border-border bg-white p-3">
                        <img
                          src="/images/wechat-qr.png"
                          alt="WeChat QR Code"
                          className="mx-auto max-h-64 w-auto object-contain"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Seal Footer */}
      <footer className="border-t border-border/80 bg-background py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <span className="seal-stamp h-9 w-9 rounded-[3px] text-sm">强</span>
              <div>
                <p className="font-serif text-sm font-bold text-foreground">
                  {isZh ? '钟智强 · Cheng Tze Keong' : 'Cheng Tze Keong · 钟智强'}
                </p>
                <p className="mt-0.5 font-calligraphy text-base text-primary/90">
                  若前方无路，我便踏出一条路
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="font-mono">Built with React · shadcn/ui · Anime.js</span>
              <Separator orientation="vertical" className="hidden h-4 sm:block" />
              <span className="font-mono">© {new Date().getFullYear()} ctkqiang.xin</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Back to top"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
