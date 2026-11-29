interface Project {
  name: string;
  description: string;
  technologies: readonly string[];
}

interface Experience {
  organization: string;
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
    title: 'Frontend & mobile',
    skills: ['TypeScript', 'React', 'Next.js', 'Astro', 'React Native', 'Expo', 'Tailwind CSS', 'Responsive & accessible design'],
  },
  {
    title: 'Backend & data',
    skills: ['Python', 'Flask', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Redis', 'WebSockets'],
  },
  {
    title: 'Cloud & delivery',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Helm', 'GitHub Actions', 'GitLab CI/CD'],
  },
  {
    title: 'AI & machine learning',
    skills: ['LLM application development', 'Retrieval-augmented generation (RAG)', 'Vector search', 'Multi-agent workflows', 'MLOps'],
  },
];

export const experience = [
  {
    organization: 'L3Harris',
    role: 'Software Engineer',
    period: 'Jan 2025 – Present',
  },
  {
    organization: 'Interstate Batteries',
    role: 'Cybersecurity Intern',
    period: 'Jun 2023 – Aug 2023',
  },
  {
    organization: 'Consumer Affairs',
    role: 'Software Engineer Intern',
    period: 'Jun 2022 – Aug 2022',
  },
] satisfies readonly Experience[];
