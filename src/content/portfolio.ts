interface Project {
  name: string;
  description: string;
  technologies: readonly string[];
}

interface Experience {
  organization: string;
  logo: string;
  role: string;
  period: string;
}

export const profile = {
  name: 'Jaden Patel',
  role: 'Software Engineer',
  introduction: 'I build full-stack applications, with a focus on cloud infrastructure and AI features powered by language models.',
  education: {
    organization: 'Oklahoma State University',
    degree: 'Bachelor’s in Computer Engineering',
    gpa: '3.9',
    period: 'August 2020 – December 2023',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/jaden-patel/',
    github: 'https://github.com/jspace202',
  },
};

export const projects = [
  {
    name: 'Actonyx AI',
    description: 'At L3Harris, I helped build the platform’s responsive interface and retrieval-augmented AI assistant, and worked on cloud infrastructure for machine learning workloads.',
    technologies: ['React', 'Flask', 'AWS', 'Kubernetes'],
  },
] satisfies readonly Project[];

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'C/C++', 'C#', 'SQL', 'HTML/CSS', 'HCL'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Astro', 'React Native', 'Expo', 'Redux', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'MUI'],
  },
  {
    title: 'Backend',
    skills: ['Flask', 'Node.js', 'Express.js', 'PostgreSQL', 'Redis', 'Celery', 'Supabase', 'BullMQ'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Terraform', 'Helm', 'Docker', 'Kubernetes', 'Gitlab CI/CD', 'Github Actions'],
  },
  {
    title: 'Design & Developer Tools',
    skills: ['Codex Desktop', 'Codex CLI', 'VSCode', 'Figma', 'Jira', 'Git', 'Github', 'Gitlab'],
  },
];

export const experience = [
  {
    organization: 'L3Harris',
    logo: '/l3harris.svg',
    role: 'Software Engineer',
    period: 'Jan 2025 – Present',
  },
  {
    organization: 'Interstate Batteries',
    logo: '/interstate-batteries.svg',
    role: 'Cybersecurity Intern',
    period: 'Jun 2023 – Aug 2023',
  },
  {
    organization: 'Consumer Affairs',
    logo: '/consumer-affairs.svg',
    role: 'Software Engineer Intern',
    period: 'Jun 2022 – Aug 2022',
  },
] satisfies readonly Experience[];
