export interface Project {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  category: ProjectCategory;
  tags: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  createdAt: string;
  stars?: number;
  forks?: number;
}

export type ProjectCategory = 
  | 'all'
  | 'web'
  | 'app'
  | 'ai'
  | 'security'
  | 'data'
  | 'blockchain'
  | 'iot';

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
  icon?: string;
  description?: string;
}

export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'devops'
  | 'mobile'
  | 'ai'
  | 'security'
  | 'embedded'
  | 'tools';

export interface SkillCategoryData {
  id: SkillCategory;
  name: string;
  nameEn: string;
  icon: string;
  skills: Skill[];
}

export interface BlogPost {
  id: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  content?: string;
  date: string;
  category: string;
  image?: string;
  url: string;
}

export interface ContactInfo {
  email: string;
  address: string;
  qq: string;
  wechat: string;
  dingtalk: string;
}

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
  color: string;
}

export interface NavItem {
  id: string;
  label: string;
  labelEn: string;
  href: string;
  icon?: string;
}

export interface PersonalInfo {
  name: string;
  nameEn: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  tagline: string;
  taglineEn: string;
  bio: string;
  bioEn: string;
  avatar: string;
  heroImage: string;
  aboutImage: string;
  location: string;
  email?: string;
  phone?: string;
  yearsExperience?: number;
}

export type Language = 'zh' | 'en';

export interface AppState {
  language: Language;
  isMenuOpen: boolean;
  isScrolled: boolean;
  showBackToTop: boolean;
  activeSection: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  homepage: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  archived: boolean;
  fork: boolean;
}
