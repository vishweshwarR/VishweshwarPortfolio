export interface NavItem {
  index: string
  label: string
  href: string
}

export interface HeroData {
  eyebrow: string
  name: string
  role: string
  introduction: string
  interests: string[]
  primaryCta: {
    label: string
    href: string
  }
  secondaryCta: {
    label: string
    href: string
  }
}

export interface AboutData {
  heading: string
  paragraphs: string[]
  highlights: {
    label: string
    value: string
  }[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
}

export interface ResearchItem {
  id: string
  title: string
  conference: string
  articleId: string
  presentationVenue: string
  presentationDate: string
  venue: string
  type: string
  summary: string
  paperUrl?: string
  githubUrl?: string
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  employmentType: string
  period: string
  workMode?: string
  points: string[]
}

export interface SocialLink {
  label: 'GitHub' | 'LinkedIn' | 'LeetCode'
  url: string | null
  handle?: string
}

export interface ContactData {
  heading: string
  description: string
  email: string | null
  socials: SocialLink[]
}

export const NAV_ITEMS: NavItem[] = [
  { index: '00', label: 'Home', href: '#home' },
  { index: '01', label: 'About', href: '#about' },
  { index: '02', label: 'Skills', href: '#skills' },
  { index: '03', label: 'Projects', href: '#projects' },
  { index: '04', label: 'Research', href: '#research' },
  { index: '05', label: 'Contact', href: '#contact' },
]

export const HERO_DATA: HeroData = {
  eyebrow: "B.Tech AI & Data Science · St. Joseph's Institute of Technology '27",
  name: 'Vishweshwar R',
  role: 'AI & Data Science Undergraduate',
  introduction:
    'Designing analytical systems, relational data workflows, and machine learning software—from accounts receivable prioritization and business adoption analytics to online learning research.',
  interests: [
    'Data Analytics',
    'SQL',
    'Artificial Intelligence',
    'Software Engineering',
  ],
  primaryCta: {
    label: 'Explore Projects',
    href: '#projects',
  },
  secondaryCta: {
    label: 'Get in Touch',
    href: '#contact',
  },
}

export const ABOUT_DATA: AboutData = {
  heading: 'Engineering grounded in data and systems',
  paragraphs: [
    "I am Vishweshwar R, pursuing a B.Tech in Artificial Intelligence & Data Science at St. Joseph's Institute of Technology, Chennai (expected graduation: 2027).",
    'My project work spans full-stack web development, SQL and Power BI analytics, and applied machine learning—alongside academic research on context-aware bug prioritization presented at ICoSICS 2026.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.Tech Artificial Intelligence & Data Science' },
    {
      label: 'Institution',
      value: "St. Joseph's Institute of Technology, Chennai (2027)",
    },
    { label: 'Research', value: 'CABP — ICoSICS 2026 (Article ID: ICOSICS-788)' },
  ],
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages & Frameworks',
    items: ['Python', 'FastAPI', 'React', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Data, Analytics & ML',
    items: ['SQL', 'MySQL', 'Power BI', 'DAX', 'Machine Learning'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Vite'],
  },
]

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'paypulse',
    title: 'PayPulse',
    subtitle: 'Financial Intelligence Platform',
    description:
      'Financial intelligence and accounts receivable collections prioritization platform.',
    tags: ['Python', 'FastAPI', 'MySQL', 'Machine Learning', 'React'],
  },
  {
    id: 'enterprisepulse',
    title: 'EnterprisePulse',
    subtitle: 'Business Digital Adoption Analytics',
    description: 'ASUSE 2025 business digital adoption analytics.',
    tags: ['SQL', 'MySQL', 'Power BI', 'DAX'],
    githubUrl: 'https://github.com/vishweshwarR/EnterprisePulse',
  },
  {
    id: 'cabp',
    title: 'CABP',
    subtitle: 'Research & Engineering Framework',
    description:
      'A Context-Aware, Self-Adapting Bug Prioritization Framework Using Online No-Regret Learning and Transparent Decision Scoring.',
    tags: ['Online Learning', 'Decision Scoring', 'ICoSICS 2026'],
    githubUrl: 'https://github.com/vishweshwarR/cabp-bug-priority',
  },
]

export const RESEARCH_DATA: ResearchItem[] = [
  {
    id: 'cabp-icosics-2026',
    title:
      'A Context-Aware, Self-Adapting Bug Prioritization Framework Using Online No-Regret Learning and Transparent Decision Scoring',
    conference: 'ICoSICS 2026',
    articleId: 'ICOSICS-788',
    presentationVenue: 'RVCE Bengaluru',
    presentationDate: '23 September 2026',
    venue: 'ICoSICS 2026 · Article ID: ICOSICS-788',
    type: 'Presented at RVCE Bengaluru, 23 September 2026',
    summary:
      'A context-aware bug prioritization framework combining online no-regret learning with transparent decision scoring for adaptive triage.',
    paperUrl: 'https://ieeexplore.ieee.org/document/11746602',
    githubUrl: 'https://github.com/vishweshwarR/cabp-bug-priority',
  },
]

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'tectzo-solutions',
    organization: 'Tectzo Solutions Private Limited',
    role: 'AI Engineer Intern',
    employmentType: 'Internship',
    period: 'September 2025 – December 2025',
    points: [],
  },
  {
    id: 'taramsys',
    organization: 'Taramsys',
    role: 'Web Designing Intern',
    employmentType: 'Internship',
    period: 'June 2021 – July 2021',
    workMode: 'Remote',
    points: [],
  },
]

export const CONTACT_DATA: ContactData = {
  heading: "Let's connect on engineering, analytics, or research.",
  description:
    'Open to software engineering, data analytics, and applied AI collaborations. Reach out directly by email or explore my profiles.',
  email: 'vishwaraghav01@gmail.com',
  socials: [
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/vishweshwar17/',
      handle: 'linkedin.com/in/vishweshwar17',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/vishweshwarR',
      handle: 'github.com/vishweshwarR',
    },
    {
      label: 'LeetCode',
      url: 'https://leetcode.com/u/vishraghav/',
      handle: 'leetcode.com/u/vishraghav',
    },
  ],
}
