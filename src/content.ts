// All of the site's words and links live here, so updating the portfolio
// never means digging through components.

const media = (path: string) => `${import.meta.env.BASE_URL}media/${path}`

export const profile = {
  name: 'Raj Chovatiya',
  shortName: 'RAJ.C',
  intro: "Hello, I'm Raj Chovatiya, an AI Engineer.",
  roles: ['AI Engineer', 'Full-Stack Engineer', 'Machine Learning Engineer'],
  headline: 'I build scalable AI systems & seamless digital experiences.',
  subtitle:
    'Specializing in Artificial Intelligence, Software Development, Vibe Coding and turning complex data into intelligent, user-centric solutions.',
  email: 'rajchovatiya70@gmail.com',
  phone: '+91 9879833165',
  phoneHref: 'tel:+919879833165',
  github: 'https://github.com/patelraj2002',
  linkedin: 'https://www.linkedin.com/in/rajchovatiya/',
  instagram: 'https://www.instagram.com/rawraj.xyz/',
  resume: media('resume/Raj_Chovatiya_Resume.pdf'),
}

export const nav = [
  { id: 'top', label: 'Index' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export const skills = [
  'Python',
  'JavaScript',
  'TensorFlow',
  'PyTorch',
  'React.js',
  'FastAPI',
  'Docker',
  'Vector DB',
  'LangChain',
  'RAG',
] as const

export type Skill = (typeof skills)[number]

export const about = {
  kicker: 'About Me',
  title: 'Full-Stack Engineer with an AI Focus',
  paragraphs: [
    'I am a results-driven Software Engineer with over a year of experience building production-grade applications that serve thousands of daily users. My expertise lies at the intersection of robust backend architecture and intelligent systems.',
    'From designing distributed systems for financial data processing to developing high-accuracy deep learning models, I am passionate about leveraging technology to solve complex problems. I thrive in collaborative environments and am committed to continuous learning and applying cutting-edge AI techniques to create impactful products.',
  ],
}

// Highlights taken from the project and experience descriptions below.
export const stats = [
  { value: 5000, suffix: '+', label: 'tickers covered', source: 'Stock Analysis Tool' },
  { value: 99, suffix: '%', label: 'precision', source: 'NeuralBlack' },
  { value: 40, suffix: '%', label: 'faster ML inference', source: 'Grabsolve Infotech' },
]

export type Cover = 'revenue' | 'oryva' | 'hire' | 'radar'

export type Project = {
  title: string
  description: string
  tags: string[]
  images: { src: string; width: number; height: number }[]
  /** A drawn cover, for projects shown without screenshots. */
  cover?: Cover
  /** What kind of project it is, shown as a small label. */
  kind?: string
  /** Short lines on how it works. */
  points?: string[]
  link?: { label: string; href: string }
}

const img = (name: string, width: number, height: number) => ({ src: media(`img/${name}.webp`), width, height })

export const projects: Project[] = [
  {
    title: 'Revenue Agentic OS',
    kind: 'Built by me · Featured',
    cover: 'revenue',
    description:
      'A multi-agent revenue intelligence system. Seven specialised agents feed an evidence pipeline and a deterministic scoring engine. LLMs only extract and explain evidence, so every score is reproducible.',
    tags: ['Multi-Agent', 'LLM', 'Deterministic Scoring', 'Evidence Pipeline'],
    points: [
      'Seven agents: white-space opportunities, migration triggers, deal fit, champion and risk, deal economics, next best action, expansion',
      'Scores Fit, Pain, Intent, Access, Deal Health, Confidence and Win Probability',
      'Evidence tracking, versioning and permission-aware processing',
    ],
    images: [],
  },
  {
    title: 'Oryva',
    kind: 'My own product · Private beta',
    cover: 'oryva',
    description:
      'An AI fashion consultant. Share one full-length photo, pick an occasion, and get a score, a verdict and notes on colour, fit, style, occasion and quality, with one thing to fix first.',
    tags: ['AI Styling', 'Product', 'iOS & Android'],
    points: [
      'Fourteen occasions, from work and interviews to weddings',
      'Reviews accessories, top, bottom and footwear together',
      'Wardrobe tracking, and compare up to three pieces before you buy',
    ],
    link: { label: 'oryvastudio.com', href: 'https://oryvastudio.com' },
    images: [],
  },
  {
    title: 'Mitoo Hire: AI Voice Interviewer',
    kind: 'Office project · Mehta Softech',
    cover: 'hire',
    description:
      'A real-time AI interview agent for the Mitoo Hire applicant tracking system. It holds spoken, multilingual interviews with candidates, listening, thinking and answering in one live voice loop.',
    tags: ['Voice AI', 'LiveKit', 'STT → LLM → TTS', 'Multilingual'],
    points: [
      'Real-time voice pipeline on LiveKit: speech to text, LLM, text to speech',
      'Interruption handling, turn-taking and fallback recovery',
      'Multilingual interviews on Claude and Sarvam AI',
      'Serverless AWS Lambda pipeline for resume parsing, candidate scoring and JD generation',
    ],
    link: { label: 'mitoo.ai/mitoo-hire', href: 'https://mitoo.ai/mitoo-hire' },
    images: [],
  },
  {
    title: 'Mitoo Radar',
    kind: 'Office project · Mehta Softech',
    cover: 'radar',
    description:
      'AI email monitoring that turns a busy inbox into short briefs. It summarises, sorts and prioritises mail across accounts, so urgent messages come first and you stay in control of every reply.',
    tags: ['Email AI', 'Summaries', 'Urgency Detection', 'SaaS'],
    points: [
      'Briefs, smart categories and custom AI flags',
      'Flags legal, security, payment and compliance mail',
      'AI reply writer with tone choice and translation',
    ],
    link: { label: 'mitoo.ai/mitoo-radar', href: 'https://mitoo.ai/mitoo-radar' },
    images: [],
  },
  {
    title: 'Industrial Anomaly Detection Pipeline',
    description:
      'An end-to-end system using autoencoders to flag product defects in real-time. Features configurable models, detailed performance logging, and visual heatmaps for quick diagnosis.',
    tags: ['Computer Vision', 'Autoencoder', 'Real-Time', 'System Design'],
    images: [img('p1-1', 1600, 1063), img('p1-2', 1500, 500), img('p1-3', 408, 442)],
  },
  {
    title: 'NeuralBlack: Medical Diagnostics AI',
    description:
      'A high-accuracy CNN model (99% precision) using ResNet50 and Transfer Learning for medical image classification, deployed with a responsive web interface for real-time diagnostics.',
    tags: ['PyTorch', 'Computer Vision', 'ResNet50', 'Healthcare'],
    images: [img('p2-1', 512, 512), img('p2-2', 1321, 1101), img('p2-3', 1600, 806), img('p2-4', 387, 278)],
  },
  {
    title: 'YouTube Content Analysis Platform',
    description:
      'An interactive platform leveraging custom LLMs and RAG for deep analysis of large-scale video content, with an optimized, real-time query pipeline for multimedia datasets.',
    tags: ['LangChain', 'RAG', 'Vector DB', 'Full-Stack'],
    images: [img('p3-1', 1024, 1024)],
  },
  {
    title: 'AI-Powered Stock Analysis Tool',
    description:
      'A Flask-based tool that aggregates data from multiple financial APIs to generate comprehensive, AI-driven investment reports for over 5000 tickers, empowering investors with actionable insights.',
    tags: ['Flask', 'Groq', 'API Integration', 'FinTech'],
    images: [img('p4-1', 1065, 905), img('p4-2', 1116, 884), img('p4-3', 1045, 854), img('p4-4', 1033, 813)],
  },
  {
    title: 'Video Detection Summary Engine',
    description:
      'Automated system processing video streams with YOLOv5 to generate per-frame JSON outputs. It summarizes findings, identifies key frames with maximum diversity, and visualizes object frequency.',
    tags: ['YOLOv5', 'Object Detection', 'Data Processing', 'Automation'],
    images: [img('p5-1', 1600, 900), img('p5-2', 1600, 900)],
  },
  {
    title: 'Model Comparison & Deployment',
    description:
      'A framework for benchmarking object detection models (e.g., YOLOv5n vs. YOLOv5s) on inference time and accuracy. Includes a fully containerized Docker deployment for portable, scalable inference.',
    tags: ['Docker', 'YOLO', 'CI/CD', 'Performance Analysis'],
    images: [img('p6-1', 750, 490)],
  },
]

export const experience = [
  {
    role: 'AI Engineer',
    org: 'Mehta Softech',
    period: 'Oct 2025 – Present',
    current: true,
    text: 'Joined the core AI team to architect and implement advanced machine learning systems, contributing to the development of next-generation financial technology solutions.',
  },
  {
    role: 'AI Engineer',
    org: 'Grabsolve Infotech',
    period: 'May 2024 – Sep 2025',
    text: 'Built and deployed production-grade AI applications using Python and GCP, reducing operational inefficiencies by 25%. Developed automated forecasting systems with 95% accuracy and optimized ML model inference performance by 40% through advanced cloud-native architecture.',
  },
  {
    role: 'Software Developer Intern',
    org: 'Drodify Proprietary Firm',
    period: 'Jan 2024 – May 2024',
    text: 'Contributed to multiple product cycles, developing Python-based solutions and implementing containerized applications with Docker and PostgreSQL.',
  },
]

export const education = {
  degree: 'Master of Computer Applications (MCA)',
  school: 'Institute of Technology, Nirma University',
}

export const contact = {
  title: "Let's build something",
  titleAccent: 'great together.',
  text: "I'm open to new collaborations and challenging projects. If you have an idea you'd like to discuss, feel free to get in touch.",
}

export const footerNote = 'Designed with inspiration, built with code.'

// Short handwritten notes beside each project in the work list. Each one is
// taken from that project's own description above.
export const projectNotes = [
  '7 agents, 1 engine',
  'my own product',
  'real-time voice interviews',
  'inbox → briefs',
  'flags defects in real time',
  '99% precision',
  'custom LLMs + RAG',
  '5,000+ tickers',
  'key frames with max diversity',
  'YOLOv5n vs YOLOv5s',
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Month index (months since Jan 2000) for a string like "Feb 2025". "Present" means this month. */
export function monthIndex(s: string, now = new Date()) {
  const t = s.trim()
  if (/present/i.test(t)) return (now.getFullYear() - 2000) * 12 + now.getMonth()
  const [m, y] = t.split(/\s+/)
  return (Number(y) - 2000) * 12 + MONTHS.indexOf(m.slice(0, 3))
}

export const monthLabel = (i: number) => ({ year: 2000 + Math.floor(i / 12), month: (i % 12) + 1, name: MONTHS[i % 12] })

/** Each role with its start and end month, oldest first. */
export function careerSpans(now = new Date()) {
  return experience
    .map((e) => {
      const [from, to] = e.period.split(/\s+[–-]\s+/)
      return { ...e, start: monthIndex(from, now), end: monthIndex(to, now) }
    })
    .sort((a, b) => a.start - b.start)
}
