export type Theme = 'dark-mode' | 'light-mode';

export interface NavItem {
  href: string;
  label: string;
}

export interface HeroStat {
  target: number;
  suffix: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  dateRange: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  featured?: boolean;
  category: string;
  title: string;
  description: string; // may include simple **bold** markup, rendered specially
  tech: string[];
  codeUrl: string;
}

export interface SkillCategory {
  id: string;
  icon: string; // font-awesome class, e.g. "fa-code"
  title: string;
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  dateRange: string;
  gpa: string;
  courses?: string[];
}

export interface ContactLink {
  id: string;
  icon: string;
  label: string;
  href: string;
}
