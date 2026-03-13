import { Project, Service, TechItem, SocialLink, NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    category: "Full Stack",
    year: 2025,
    description:
      "A modern e-commerce platform with real-time inventory management, payment processing, and an admin dashboard.",
    image: "/projects/project-1.jpg",
    href: "#",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
  },
  {
    title: "AI Dashboard",
    category: "Product",
    year: 2025,
    description:
      "An analytics dashboard powered by machine learning, providing real-time insights and predictive analytics.",
    image: "/projects/project-2.jpg",
    href: "#",
    tags: ["React", "Python", "TensorFlow", "D3.js"],
  },
  {
    title: "Developer Toolkit",
    category: "Open Source",
    year: 2024,
    description:
      "A suite of CLI tools and libraries that streamline the development workflow for modern web applications.",
    image: "/projects/project-3.jpg",
    href: "#",
    tags: ["Node.js", "TypeScript", "CLI", "npm"],
  },
  {
    title: "Real-Time Chat App",
    category: "Full Stack",
    year: 2024,
    description:
      "A scalable real-time messaging platform with end-to-end encryption, file sharing, and video calls.",
    image: "/projects/project-4.jpg",
    href: "#",
    tags: ["Next.js", "WebSocket", "Redis", "WebRTC"],
  },
];

export const services: Service[] = [
  {
    title: "Frontend Engineering",
    description:
      "Crafting performant, accessible, and visually stunning user interfaces with modern frameworks and animation libraries.",
    skills: [
      "React & Next.js",
      "TypeScript",
      "Animation & Motion Design",
      "Responsive Design",
      "Performance Optimization",
    ],
  },
  {
    title: "Backend Development",
    description:
      "Building robust, scalable server-side architectures and APIs that power complex applications.",
    skills: [
      "Node.js & Express",
      "RESTful & GraphQL APIs",
      "Database Design",
      "Authentication & Security",
      "Cloud Infrastructure",
    ],
  },
  {
    title: "Architecture & Systems",
    description:
      "Designing scalable system architectures and leading technical decisions from concept to production.",
    skills: [
      "System Design",
      "Microservices",
      "CI/CD Pipelines",
      "Code Review & Mentoring",
      "Technical Strategy",
    ],
  },
];

export const techStack: TechItem[] = [
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "GSAP", category: "frontend" },
  { name: "Motion", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Redis", category: "backend" },
  { name: "GraphQL", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "Docker", category: "devops" },
  { name: "AWS", category: "devops" },
  { name: "Vercel", category: "devops" },
  { name: "GitHub Actions", category: "devops" },
  { name: "Figma", category: "design" },
  { name: "Git", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Linux", category: "tools" },
];

export const socialLinks: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com" },
  { platform: "LinkedIn", url: "https://linkedin.com" },
  { platform: "Twitter", url: "https://twitter.com" },
  { platform: "Email", url: "mailto:hello@example.com" },
];
