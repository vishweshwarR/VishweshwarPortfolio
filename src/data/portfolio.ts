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
  application: string
}

export type ProjectId = 'paypulse' | 'enterprisepulse' | 'cabp'

export interface ProjectItem {
  id: ProjectId
  title: string
  subtitle: string
  question: string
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
  { index: '01', label: 'Projects', href: '#projects' },
  { index: '02', label: 'Research', href: '#research' },
  { index: '03', label: 'About', href: '#about' },
  { index: '04', label: 'Skills', href: '#skills' },
  { index: '05', label: 'Experience', href: '#experience' },
  { index: '06', label: 'Contact', href: '#contact' },
]

export const HERO_DATA: HeroData = {
  eyebrow: 'Class of 2027',
  name: 'Vishweshwar R',
  role: 'AI & Data Science Undergraduate',
  introduction:
    'I combine data analytics and applied machine learning to build software that helps people make informed decisions.',
  interests: [
    'Data Analytics',
    'SQL',
    'Artificial Intelligence',
    'Software Engineering',
  ],
  primaryCta: {
    label: 'Explore projects',
    href: '#projects',
  },
  secondaryCta: {
    label: 'Get in touch',
    href: '#contact',
  },
}

export const ABOUT_DATA: AboutData = {
  heading: 'About me',
  paragraphs: [
    'I’m interested in what happens between a row of data and the decision someone makes with it.',
    'That interest takes me from writing SQL queries and defining measures in Power BI to building APIs and React interfaces. In my research, I study how a model can adapt to feedback while keeping its reasoning visible.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.Tech Artificial Intelligence & Data Science' },
    {
      label: 'Institution',
      value: "St. Joseph's Institute of Technology, Chennai",
    },
    { label: 'Expected graduation', value: '2027' },
  ],
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Data analytics',
    items: ['SQL', 'MySQL', 'Power BI', 'DAX'],
    application: 'Joining survey records and defining adoption measures in EnterprisePulse.',
  },
  {
    category: 'Applied machine learning',
    items: ['Python', 'Machine Learning', 'Online Learning'],
    application: 'Explaining invoice risk in PayPulse and adapting bug rankings in CABP.',
  },
  {
    category: 'Software engineering',
    items: ['FastAPI', 'React', 'TypeScript', 'HTML5', 'CSS3'],
    application: 'Connecting scoring services to a React interface for collections teams.',
  },
  {
    category: 'Development tools',
    items: ['Git', 'GitHub', 'Vite'],
    application: 'Tracking changes, sharing code and building web applications.',
  },
]

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'paypulse',
    title: 'PayPulse',
    subtitle: 'Financial Intelligence Platform',
    question: 'Which overdue invoices need attention first?',
    description:
      'PayPulse ranks overdue invoices for collections teams and shows the factors behind each priority. A FastAPI service connects MySQL records to an explainable risk model and a React work queue.',
    tags: ['Python', 'FastAPI', 'MySQL', 'Machine Learning', 'React'],
  },
  {
    id: 'enterprisepulse',
    title: 'EnterprisePulse',
    subtitle: 'Business Digital Adoption Analytics',
    question: 'How do businesses adopt digital tools?',
    description: 'EnterprisePulse turns ASUSE 2025 survey records into a Power BI model. SQL handles the joins and grouping, while DAX measures describe four dimensions of digital adoption.',
    tags: ['SQL', 'MySQL', 'Power BI', 'DAX'],
    githubUrl: 'https://github.com/vishweshwarR/EnterprisePulse',
  },
  {
    id: 'cabp',
    title: 'CABP',
    subtitle: 'Research & Engineering Framework',
    question: 'How can bug priorities adapt to feedback?',
    description:
      'CABP ranks bugs using context and transparent scoring weights. Online no-regret learning updates those weights as feedback arrives, so engineers can inspect why a bug moves in the queue.',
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
  heading: 'Get in touch',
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
