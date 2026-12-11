export type Locale = 'zh' | 'en';
export type PolarityTheme = 'demon' | 'pearl';

export type ProjectCategory =
  | 'all'
  | 'org'
  | 'redteam'
  | 'blueteam'
  | 'osint-mcp'
  | 'hardware-mobile'
  | 'systems-ai';

export type RepoOwner = 'NezhaCyber' | 'ctkqiang';

export type RelicType =
  | 'qiankun'
  | 'spear'
  | 'wheels'
  | 'sash'
  | 'lotus'
  | 'cauldron'
  | 'seal';

export interface Bilingual {
  zh: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  title: Bilingual;
  subtitle: Bilingual;
  description: Bilingual;
  highlights: Bilingual[];
  category: Exclude<ProjectCategory, 'all' | 'org'>;
  owner: RepoOwner;
  relic?: RelicType;
  language: string;
  tags: string[];
  repoName?: string;
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  metrics?: string;
  featured?: boolean;
  crownPick?: boolean;
  starsFallback?: number;
  year: string;
}

export interface SecurityAdvisory {
  id: string;
  code: string;
  kind: 'CVE' | 'CNVD' | 'RESEARCH';
  target: string;
  severity: 'CRITICAL' | 'HIGH' | 'CERTIFIED';
  title: Bilingual;
  summary: Bilingual;
  year: string;
  link?: string;
}

export interface CareerMilestone {
  id: string;
  period: string;
  company: Bilingual;
  role: Bilingual;
  location: Bilingual;
  chapter: Bilingual;
  impactMetric: string;
  summary: Bilingual;
  achievements: Bilingual[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  name: Bilingual;
  tagline: Bilingual;
  skills: {
    name: string;
    level: number;
    note: Bilingual;
  }[];
}

export interface NezhaQuote {
  id: string;
  film: 'nezha1' | 'nezha2';
  polarity: 'demon' | 'pearl';
  zh: string;
  en: string;
  speaker: Bilingual;
  context: Bilingual;
  resonance: Bilingual;
}

export interface LotusPetal {
  id: number;
  title: Bilingual;
  kanji: string;
  filmRef: Bilingual;
  story: Bilingual;
  accent: string;
}

export interface GithubRepoStats {
  full_name: string;
  name: string;
  owner: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  description: string | null;
  pushed_at: string;
}
