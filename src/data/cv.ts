export const profile = {
  name: 'Erel Agassy Ben Gigi',
  role: 'Software Engineer & Scrum Master',
  roles: [
    'Software Engineer',
    'Scrum Master',
    'Backend Developer',
    'Problem Solver',
    'Python Enthusiast',
  ],
  tagline:
    'Python, Agile, and a bias for shipping. I build reliable backends and lead teams that keep momentum.',
  location: 'Hamatmid 32, Ramat Gan',
  email: 'erel.agassy@gmail.com',
  phone: '052-744-9993',
  phoneHref: '+972527449993',
  // TODO: replace with real URLs when available
  github: '#',
  linkedin: '#',
}

export const about =
  "Software Engineer and Scrum Master with extensive experience in Python, Agile methodologies, and team collaboration. Known for strong problem-solving skills, effective communication, and a proactive approach to process improvement, ensuring efficient and high-quality software delivery."

export type Experience = {
  company: string
  role: string
  period: string
  bullets: string[]
}

export const experience: Experience[] = [
  {
    company: 'Optibus',
    role: 'Software Engineer & Scrum Master',
    period: '2022 — October 2024',
    bullets: [
      'Designed, developed, and optimized scalable backend systems in Python, significantly improving system performance and reliability.',
      'Built and refined automation frameworks with Cypress (JavaScript), reducing testing time and boosting deployment speed.',
      'Facilitated Agile ceremonies — daily stand-ups, sprint planning, and retrospectives — driving continuous team alignment and productivity.',
      'Partnered with product managers, designers, and stakeholders to define, prioritize, and deliver features that hit sprint goals.',
    ],
  },
  {
    company: 'Optibus',
    role: 'Software QA Automation Engineer',
    period: '2019 — 2022',
    bullets: [
      'Designed and implemented an automation framework using Cypress (JavaScript), streamlining testing and reducing manual QA time.',
      'Collaborated within an Agile team to identify, analyze, and resolve bugs, improving product reliability and user experience.',
      'Daily work with JIRA, Jenkins, and MongoDB to manage tasks, deploy builds, and maintain database integrity.',
    ],
  },
  {
    company: 'Ness Technologies',
    role: 'Software QA Automation Engineer',
    period: '2018 — 2019',
    bullets: [
      'Established and managed the quality cycle for mission-critical military web systems.',
      'Collaborated with developers to identify and resolve bugs, enhancing system reliability for intelligence operations.',
    ],
  },
]

export type Education = {
  school: string
  degree: string
  period: string
  note?: string
}

export const education: Education[] = [
  {
    school: 'The Open University',
    degree: 'B.Sc. Computer Science',
    period: '2023 — Present',
  },
  {
    school: 'Harishonim High School',
    degree: 'Full matriculation diploma — gifted program',
    period: '2011 — 2014',
  },
]

export type Skill = { name: string; level: number }

export const skillGroups: Array<{
  title: string
  items: Skill[] | string[]
  hasLevels: boolean
}> = [
  {
    title: 'Technical',
    hasLevels: true,
    items: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 82 },
      { name: 'React', level: 75 },
      { name: 'HTML', level: 85 },
      { name: 'CSS', level: 80 },
      { name: 'Java', level: 55 },
    ],
  },
  {
    title: 'Tools',
    hasLevels: true,
    items: [
      { name: 'JIRA', level: 95 },
      { name: 'GitHub', level: 92 },
      { name: 'Jenkins', level: 82 },
      { name: 'Cypress', level: 88 },
      { name: 'MongoDB', level: 70 },
    ],
  },
  {
    title: 'Methodologies',
    hasLevels: true,
    items: [
      { name: 'Agile', level: 95 },
      { name: 'Scrum', level: 95 },
    ],
  },
  {
    title: 'Soft skills',
    hasLevels: false,
    items: [
      'Team player',
      'Highly motivated',
      'Proactive problem-solver',
      'Strong communicator',
    ],
  },
]

export const military = {
  unit: 'IDF — Unit 8200',
  period: '2016 — 2018',
  role: 'Intelligence Analyst',
  bullets: [
    'Operated GIS intelligence systems in high-stakes environments, working rotating shifts to support real-time decision-making.',
    'Recognized for excellence by the unit commander for outstanding performance and dedication.',
    'Commander at Bahad 15 — trained and led soldiers in intelligence operations.',
    'Currently active in Reserve Duty.',
  ],
}

export const volunteer = [
  'Scouts Leader — led youth for 3 years, fostering teamwork and leadership.',
  'Community Service — a year of social service in Dimona with the Scouts.',
  'International Experience — guided at Camp NJY, Pennsylvania.',
  'ProWomen Program — engaged in a university program supporting women in tech through lectures.',
]

export const stats = [
  { value: 6, suffix: '+', label: 'Years in software' },
  { value: 3, suffix: '', label: 'Years as Scrum Master' },
  { value: 2, suffix: '', label: 'Years IDF 8200' },
  { value: 100, suffix: '%', label: 'Caffeinated' },
]

export const testimonial = {
  quote:
    'Recognized for excellence for outstanding performance and dedication — a reliable operator in high-stakes environments.',
  author: 'Unit Commander, IDF 8200',
  context: '2018',
}

export const techMarquee = [
  'Python',
  'JavaScript',
  'React',
  'TypeScript',
  'Node',
  'Java',
  'HTML',
  'CSS',
  'Cypress',
  'JIRA',
  'Jenkins',
  'GitHub',
  'MongoDB',
  'Agile',
  'Scrum',
  'REST APIs',
  'CI/CD',
]
