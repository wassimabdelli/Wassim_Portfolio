import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'kinderflow',
    title: 'KinderFlow',
    description:
      'Plateforme SaaS multi-garderies gérant 5 profils avec authentification JWT et contrôle d’accès par rôle : suivi quotidien, présences par QR code, facturation parents, achats fournisseurs, notifications push et journal d’audit.',
    category: 'Full-Stack',
    stack: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'Firebase', 'Cloudinary'],
    githubLink: 'https://github.com/wassimabdelli',
    image: '',
  },
  {
    id: 'ideaspark',
    title: 'IdeaSpark',
    description:
      'Application mobile assistée par Intelligence Artificielle destinée aux créateurs de contenu, combinant un backend Spring Boot et des microservices IA sous FastAPI.',
    category: 'IA',
    stack: ['Flutter', 'Spring Boot', 'FastAPI', 'LLM'],
    githubLink: 'https://github.com/wassimabdelli',
    image: '',
  },
  {
    id: 'glumate',
    title: 'Glumate',
    description:
      'Application mobile dédiée aux patients diabétiques enrichie par l’IA, avec traitement des données et fonctionnalités intelligentes via Spring Boot et FastAPI.',
    category: 'IA',
    stack: ['Flutter', 'Spring Boot', 'FastAPI', 'IA'],
    githubLink: 'https://github.com/wassimabdelli',
    image: '',
  },
  {
    id: 'peaky-play',
    title: 'Peaky Play',
    description:
      'Application mobile native multiplateforme (iOS et Android) pour la gestion des académies de football, centralisée autour d’une API NestJS.',
    category: 'Mobile',
    stack: ['SwiftUI', 'Jetpack Compose', 'NestJS'],
    githubLink: 'https://github.com/wassimabdelli',
    image: '',
  },
];