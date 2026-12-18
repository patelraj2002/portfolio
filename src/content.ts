// All of the site's words and links live here, so updating the portfolio
// never means digging through components.

const media = (path: string) => `${import.meta.env.BASE_URL}media/${path}`

export const profile = {
  name: 'Raj Chovatiya',
  headline: 'AI Engineer — Multi-Agent Systems, Real-Time Voice AI, RAG & LLM Evaluation',
  roles: ['AI Engineer', 'Multi-Agent Systems', 'Real-Time Voice AI', 'RAG & LLM Evaluation'],
  email: 'rajchovatiya70@gmail.com',
  phone: '+91 98798 33165',
  phoneHref: 'tel:+919879833165',
  github: 'https://github.com/patelraj2002',
  linkedin: 'https://www.linkedin.com/in/rajchovatiya/',
  instagram: 'https://www.instagram.com/rawraj.xyz/',
  resume: media('resume/Raj_Chovatiya_Resume.pdf'),
}

export const stack = [
  {
    group: 'LLM & Agentic Stack',
    items: ['LangGraph', 'LangChain', 'LlamaIndex', 'Tool / Function Calling', 'Prompt Engineering', 'AWS Bedrock (Claude, Mistral)', 'OpenAI', 'Sarvam AI', 'LoRA / QLoRA Fine-Tuning'],
  },
  {
    group: 'Retrieval & Data',
    items: ['RAG', 'pgvector', 'FAISS', 'ChromaDB', 'Hybrid Dense + BM25', 'Reranking', 'PostgreSQL', 'Redis', 'MongoDB'],
  },
  {
    group: 'Evaluation & Reliability',
    items: ['Regression Test Sets', 'Intent-Accuracy Tracking', 'Deterministic Scoring Engines', 'Sandboxed Code Execution', 'Permission-Aware Processing'],
  },
  {
    group: 'Voice AI & Real-Time',
    items: ['LiveKit', 'STT → LLM → TTS', 'Interruption Handling', 'Turn-Taking', 'Audio Streaming', 'WebSocket'],
  },
  {
    group: 'ML & Computer Vision',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Autoencoders', 'PaDiM', 'OCR'],
  },
  {
    group: 'Cloud, Backend & Languages',
    items: ['AWS (Bedrock, Lambda)', 'GCP', 'Docker', 'CI/CD', 'BullMQ', 'Python', 'TypeScript (NestJS)', 'FastAPI', 'SQL'],
  },
] as const

export type Project = {
  title: string
  description: string
  tags: string[]
  images: { src: string; width: number; height: number }[]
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
    kind: 'Featured',
    description:
      'Seven specialised agents feed an evidence pipeline and a deterministic scoring engine. LLMs only extract and explain evidence, so every score is reproducible.',
    tags: ['Multi-Agent', 'LLM', 'Deterministic Scoring', 'Evidence Pipeline'],
    points: [
      'Scores Fit, Pain, Intent, Access, Deal Health, Confidence and Win Probability',
      'Evidence tracking, versioning and permission-aware processing',
      'Same evidence in, same score out',
    ],
    images: [],
  },
  {
    title: 'Multi-Agent HR Assistant',
    kind: 'Mehta Softech',
    description:
      'A LangGraph assistant where a router and 5 dispatcher agents orchestrate 80+ tools over 350+ HR APIs for attendance, payroll and leave, with RAG over HR policies.',
    tags: ['LangGraph', 'Multi-Agent', 'Tool Calling', 'RAG'],
    points: [
      'A router hands each request to one of 5 dispatcher agents',
      '80+ tools over the platform’s 350+ HR APIs',
      '95% intent accuracy on a regression test set, re-run after every change',
    ],
    images: [],
  },
  {
    title: 'Mitoo Hire: AI Voice Interviewer',
    kind: 'Mehta Softech',
    description:
      'A real-time interview agent for an applicant tracking system. It holds spoken, multilingual interviews with candidates in one live voice loop.',
    tags: ['LiveKit', 'STT → LLM → TTS', 'Claude', 'Sarvam AI', 'AWS Lambda'],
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
    title: 'Conversational Data Analytics Engine',
    description:
      'Ask plain-English questions over a 70+ table schema. A 4-agent LangGraph StateGraph plans, queries, analyses and writes the answer.',
    tags: ['LangGraph', 'pgvector', 'Hybrid Search', 'Sandboxed Python'],
    points: [
      'Orchestrator, data engineer, data scientist and synthesiser agents',
      'pgvector schema mapping with hybrid dense + BM25 retrieval',
      'Sandboxed Python execution for the analysis step',
    ],
    images: [],
  },
  {
    title: 'Mitoo Radar: AI Email Radar',
    kind: 'Mehta Softech · built solo',
    description:
      'A multi-account email platform with LLM classification, summaries, reply drafting and hybrid search. I built it solo in 1.5 weeks.',
    tags: ['Mistral (AWS Bedrock)', 'NestJS', 'Angular', 'PostgreSQL', 'BullMQ'],
    points: [
      'IMAP/SMTP and OAuth across several accounts',
      'Classification, summaries and reply drafting on Mistral via AWS Bedrock',
      'Hybrid search across the whole inbox',
    ],
    link: { label: 'mitoo.ai/mitoo-radar', href: 'https://mitoo.ai/mitoo-radar' },
    images: [],
  },
  {
    title: 'AI Calling Agent',
    kind: 'Mehta Softech',
    description:
      'An inbound and outbound appointment-booking caller with real-time audio streaming, calendar integration and stateful multi-turn conversations.',
    tags: ['Voice AI', 'LiveKit', 'Audio Streaming', 'Calendar'],
    images: [],
  },
  {
    title: 'AI + Human Support Chat',
    kind: 'Mehta Softech',
    description:
      'An embeddable support widget with RAG answers, live WebSocket handover to human agents and end-to-end encrypted messaging, for the multi-tenant Mitoo suite.',
    tags: ['RAG', 'WebSocket', 'E2E Encryption', 'Multi-Tenant'],
    images: [],
  },
  {
    title: 'Oryva',
    kind: 'My own product',
    description:
      'An AI fashion consultant. Share one full-length photo, pick an occasion, and get a score, a verdict and notes on colour, fit, style, occasion and quality.',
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
    title: 'AI Revenue & Marketing Automation',
    description:
      'An Apollo + Shopify agent that finds abandoned checkouts, enriches leads and pushes follow-ups into the CRM, plus a marketing-content agent on AWS Bedrock (Claude).',
    tags: ['Agents', 'Apollo', 'Shopify', 'AWS Bedrock'],
    images: [],
  },
  {
    title: 'Financial Document Intelligence',
    kind: 'Grabsolve Infotech',
    description:
      'RAG and document classification over 50,000+ financial documents a month, with 90% classification accuracy and sub-second vector search on AWS and GCP.',
    tags: ['LangChain', 'ChromaDB', 'FAISS', 'AWS', 'GCP'],
    images: [],
  },
  {
    title: 'Industrial Anomaly Detection Pipeline',
    kind: 'Grabsolve Infotech',
    description:
      'TensorFlow autoencoder and PaDiM models with real-time GPU inference on 1,000+ products an hour, Docker deployment and automated threshold alerts.',
    tags: ['TensorFlow', 'Autoencoder', 'PaDiM', 'Docker'],
    images: [img('p1-1', 1600, 1063), img('p1-2', 1500, 500), img('p1-3', 408, 442)],
  },
  {
    title: 'NeuralBlack: Medical Diagnostics AI',
    description:
      'A CNN model (99% precision) using ResNet50 and transfer learning for medical image classification, deployed with a responsive web interface for real-time diagnostics.',
    tags: ['PyTorch', 'Computer Vision', 'ResNet50', 'Healthcare'],
    images: [img('p2-1', 512, 512), img('p2-2', 1321, 1101), img('p2-3', 1600, 806), img('p2-4', 387, 278)],
  },
  {
    title: 'YouTube Content Analysis Platform',
    description:
      'An interactive platform using custom LLMs and RAG for deep analysis of large-scale video content, with a real-time query pipeline for multimedia datasets.',
    tags: ['LangChain', 'RAG', 'Vector DB', 'Full-Stack'],
    images: [img('p3-1', 1024, 1024)],
  },
  {
    title: 'AI-Powered Stock Analysis Tool',
    description:
      'A Flask tool that aggregates data from multiple financial APIs to generate AI-driven investment reports for over 5,000 tickers.',
    tags: ['Flask', 'Groq', 'API Integration', 'FinTech'],
    images: [img('p4-1', 1065, 905), img('p4-2', 1116, 884), img('p4-3', 1045, 854), img('p4-4', 1033, 813)],
  },
  {
    title: 'Video Detection Summary Engine',
    description:
      'Processes video streams with YOLOv5 into per-frame JSON, summarises findings, picks key frames with maximum diversity and charts object frequency.',
    tags: ['YOLOv5', 'Object Detection', 'Automation'],
    images: [img('p5-1', 1600, 900), img('p5-2', 1600, 900)],
  },
  {
    title: 'Model Comparison & Deployment',
    description:
      'Benchmarks object detection models (YOLOv5n vs YOLOv5s) on inference time and accuracy, with a fully containerised Docker deployment.',
    tags: ['Docker', 'YOLO', 'CI/CD', 'Benchmarking'],
    images: [img('p6-1', 750, 490)],
  },
]

/** The address part for a project's own page, made from its title. */
export const projectSlug = (p: Project) =>
  p.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** How many projects show before "See all". */
export const featuredCount = 6

export const experience = [
  {
    role: 'AI Engineer',
    org: 'Mehta Softech',
    place: 'Ahmedabad',
    period: 'Oct 2025 – Present',
    current: true,
    points: [
      'Multi-agent HR assistant on LangGraph: a router and 5 dispatcher agents over 80+ tools and 350+ HR APIs, at 95% intent accuracy on a regression set re-run after every change.',
      'Real-time AI voice interviewer on LiveKit with interruption handling, turn-taking and fallback recovery, running multilingual interviews on Claude and Sarvam AI.',
      'Inbound and outbound appointment-booking calling agent with real-time audio streaming and calendar integration.',
      'AI Email Radar, built solo in 1.5 weeks, and an AI + human support chat with live handover for the Mitoo suite.',
    ],
  },
  {
    role: 'AI Engineer',
    org: 'Grabsolve Infotech',
    place: 'Ahmedabad',
    period: 'May 2024 – Sep 2025',
    points: [
      'RAG and document classification over 50,000+ financial documents a month, at 90% accuracy with sub-second vector search.',
      'Autoencoder and PaDiM defect detection with real-time GPU inference on 1,000+ products an hour.',
      'OCR pipelines processing 10,000+ documents a month.',
    ],
  },
  {
    role: 'AI/ML Developer Intern',
    org: 'Drodify Proprietary Firm',
    place: 'Ahmedabad',
    period: 'Jan 2024 – May 2024',
    points: ['Fine-tuned open-source LLMs with LoRA for domain tasks and containerised model serving in Docker.'],
  },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Nirma University, Ahmedabad', period: '2022 – 2024' },
  { degree: 'Bachelor of Commerce (B.Com)', school: 'Gujarat University, Ahmedabad', period: '2019 – 2022' },
]

export const certifications = [
  'Google Cloud: Big Data and Machine Learning Fundamentals',
  'Google Cloud: Introduction to Data Analytics',
  'Google Cloud: Deploying ML Models',
]
