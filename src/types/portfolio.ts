export interface Personal {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolioResume: string;
  [key: string]: any; // Forward compatibility for new fields
}

export interface About {
  bio: string;
  [key: string]: any; // Forward compatibility for new fields
}

export interface Skills {
  languages: string[];
  analytics: string[];
  frameworks: string[];
  tools: string[];
  [key: string]: any; // Forward compatibility for new fields
}

export interface Project {
  title: string;
  category: string;
  type: string;
  featured: boolean;
  status: string;
  github: string;
  image: string;
  tech: string[];
  description: string;
  problem: string;
  solution: string;
  keyLearnings: string[];
  [key: string]: any; // Forward compatibility for new fields
}

export interface Certifications {
  file: string;
  [key: string]: any; // Forward compatibility for new fields
}

export interface PortfolioData {
  personal: Personal;
  about: About;
  skills: Skills;
  featuredProjects: Project[];
  certifications: Certifications;
  [key: string]: any; // Forward compatibility for new root sections (timeline, experience, etc.)
}
