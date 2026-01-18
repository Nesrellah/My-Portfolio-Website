
export interface Project {
  title: string;
  description: string;
  technologies: string[];
  role?: string;
  githubUrl: string;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
  type?: 'internship' | 'academic' | 'work';
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  status: string;
  url?: string;
}
