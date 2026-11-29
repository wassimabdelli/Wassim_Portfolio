interface Skill {
  name: string;
  category: 'Mobile' | 'Web' | 'Backend' | 'IA' | 'Tools';
  icon?: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  category: 'Mobile' | 'Full-Stack' | 'IA';
  stack: string[];
  githubLink?: string;
  image?: string;
}

interface Experience {
  id: string;
  role: string;
  company: string;
  year: string;
  description: string;
  stack: string[];
}

export type { Skill, Project, Experience };