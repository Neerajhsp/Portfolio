export type ProjectCategory =
  | "All"
  | "C++"
  | "Python"
  | "Frontend"
  | "Full Stack"
  | "Data Analytics"
  | "Other";

export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export type ProjectDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  github: string;
  liveDemo?: string;
  image: string;
  category: Exclude<ProjectCategory, "All">;
  status: ProjectStatus;
  date: string;
  tags: string[];
  difficulty: ProjectDifficulty;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  description: string;
  date?: string;
  credentialUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  duration: string;
  status: string;
  description: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export interface PersonalInfo {
  name: string;
  firstName: string;
  roles: string[];
  status: string;
  location: string;
  phones: string[];
  email: string;
  linkedin: string;
  github: string;
  shortIntro: string;
  aboutParagraph: string;
  resumeUrl: string;
}

export interface GitHubUser {
  login: string;
  avatar_url: string;
  followers: number;
  following: number;
  public_repos: number;
  html_url: string;
  bio: string | null;
  name: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}
