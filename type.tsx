import { IconType } from "react-icons";

export interface IProfile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  headline: string;
  availability: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  github: string;
  portfolioUrl: string;
  cvPath: string;
  cvDownloadName: string;
  summary: string;
}

export interface IService {
  title: string;
  about: string;
  tags: string[];
  Icon: IconType;
}

export interface ISkillGroup {
  category: string;
  items: string[];
}

export interface IExperience {
  id: string;
  role: string;
  company: string;
  clientOrUnit?: string;
  period: string;
  isCurrent?: boolean;
  highlights: string[];
  techs: string[];
}

export interface IEducation {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  thesis: string;
}

export interface IAwardOrLeadership {
  title: string;
  period: string;
  description: string;
}

export type ProjectCategory =
  | "All"
  | "Enterprise"
  | "Full-Stack"
  | "Frontend"
  | "Mobile";

export interface IProject {
  id: number;
  name: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  image_path?: string;
  deployed_url?: string;
  github_url?: string;
  category: Exclude<ProjectCategory, "All">[];
  key_techs: string[];
  isConfidential?: boolean;
}
