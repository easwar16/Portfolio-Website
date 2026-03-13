export interface Project {
  title: string;
  category: string;
  year: number;
  description: string;
  image: string;
  href?: string;
  tags: string[];
}

export interface Service {
  title: string;
  description: string;
  skills: string[];
}

export interface TechItem {
  name: string;
  category: "frontend" | "backend" | "devops" | "design" | "tools";
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}
