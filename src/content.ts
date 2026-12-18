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
  /** The real problem it solves and who it is for. */
  useCase?: string
  /** How someone uses it, step by step. */
  flow?: string[]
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
    useCase:
      "Sales and revenue teams have to decide which accounts and deals deserve their time. Scores from a plain LLM can change from one run to the next, so nobody can trust or explain them. Revenue Agentic OS gives every account and deal a score that traces back to the evidence behind it and comes out the same every time.",
    flow: [
      "Seven agents read the account and deal information, each looking for one kind of signal, such as untapped opportunities, deal risk or expansion openings",
      "Every finding is stored as evidence, with where it came from and which version it is",
      "The deterministic engine turns that evidence into scores for Fit, Pain, Intent, Access, Deal Health, Confidence and Win Probability",
      "The team sees each score with the evidence that explains it, and the next best action to take",
    ],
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
      'A LangGraph assistant used by 10,000+ employees, where a router and 5 dispatcher agents orchestrate 80+ tools over 350+ HR APIs for attendance, payroll and leave, with RAG over HR policies.',
    useCase:
      "An HR platform has hundreds of features spread across many screens. This assistant lets employees and HR teams ask for what they need in plain language, such as checking attendance, applying for leave, looking up a payroll detail or reading a policy, and get it done in one chat.",
    flow: [
      "Someone asks a question or makes a request in the chat",
      "The router works out what they want and hands it to the right dispatcher agent",
      "That agent calls the right tools on the platform’s HR APIs, or looks up the HR policy",
      "The answer, or the finished action, comes back in the chat",
    ],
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
      'A real-time interview agent for an applicant tracking system that has run 500+ candidate interviews. It holds spoken, multilingual interviews in one live voice loop.',
    useCase:
      "Recruiters spend hours on first-round screening calls. Mitoo Hire’s AI interviewer holds that first spoken interview with each candidate, in more than one language, so recruiters can spend their time on the candidates who fit.",
    flow: [
      "The job description is generated and each candidate’s resume is parsed",
      "The candidate joins a live voice interview with the AI interviewer",
      "The interviewer asks questions, listens, handles interruptions and follows up like a person would",
      "Each candidate is scored, so recruiters see who to move forward",
    ],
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
    useCase:
      "People often need numbers from the company database but can’t write SQL, so they wait for an analyst. This engine lets them ask a question in plain English and get the answer, with the analysis behind it.",
    flow: [
      "Ask a question in plain English",
      "The orchestrator plans the work, and the data engineer finds the right tables among 70+ and pulls the data",
      "The data scientist runs the analysis in a safe sandbox",
      "The synthesiser writes the answer back in plain language",
    ],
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
      'A multi-account email platform with LLM classification, summaries, reply drafting and hybrid search, now used by 1,500+ users. I built it solo in 1.5 weeks.',
    useCase:
      "People who handle several email accounts lose time sorting every message and can miss the ones that matter. Mitoo Radar brings every account into one place, flags what needs attention, summarises long emails and drafts replies.",
    flow: [
      "Connect several email accounts",
      "Every new email is classified and summarised",
      "Emails that need attention are flagged, so they don’t get lost",
      "Search across every inbox at once, and send a drafted reply after a quick check",
    ],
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
      'An inbound and outbound appointment-booking caller that has handled 10,000+ calls, with real-time audio streaming, calendar integration and stateful multi-turn conversations.',
    useCase:
      "Businesses that run on appointments miss calls and spend staff time booking slots by phone. This agent answers incoming calls and makes outgoing ones, talks with callers naturally and books the appointment straight into the calendar.",
    flow: [
      "A customer calls, or the agent calls a customer",
      "It holds a natural conversation and remembers what was said earlier in the call",
      "It checks the calendar for a free slot",
      "It books the appointment and confirms it on the call",
    ],
    tags: ['Voice AI', 'LiveKit', 'Audio Streaming', 'Calendar'],
    images: [],
  },
  {
    title: 'AI + Human Support Chat',
    kind: 'Mehta Softech',
    description:
      'An embeddable support widget that has resolved 15,000+ support issues, with RAG answers, live WebSocket handover to human agents and end-to-end encrypted messaging, for the multi-tenant Mitoo suite.',
    useCase:
      "Companies need to answer customer questions quickly without a person on every chat. This widget answers common questions from the company’s own content and hands the chat to a human agent when needed, with messages encrypted end to end.",
    flow: [
      "A company adds the widget to its website or app",
      "A customer asks a question and gets an answer drawn from the company’s own content",
      "When the AI can’t help, the chat moves live to a human agent",
      "Each company’s data stays separate, and every message stays encrypted",
    ],
    tags: ['RAG', 'WebSocket', 'E2E Encryption', 'Multi-Tenant'],
    images: [],
  },
  {
    title: 'Oryva',
    kind: 'My own product',
    description:
      'An AI fashion consultant. Share one full-length photo, pick an occasion, and get a score, a verdict and notes on colour, fit, style, occasion and quality.',
    useCase:
      "Before an interview, a wedding or a night out, people want to know whether their outfit works. Oryva is a personal fashion consultant that gives honest, specific feedback from a single photo.",
    flow: [
      "Take one full-length photo",
      "Pick the occasion from fourteen options",
      "Get a score, a verdict and notes on colour, fit, style, occasion and quality",
      "Track your wardrobe, and compare up to three pieces before you buy",
    ],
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
    useCase:
      "Online stores lose sales when shoppers leave at checkout, and following up by hand is slow. This agent finds those shoppers, learns more about them and puts a follow-up in the CRM, while a second agent writes the marketing content.",
    flow: [
      "Find abandoned checkouts in the Shopify store",
      "Enrich each lead with Apollo",
      "Push a follow-up into the CRM for the sales team",
      "Generate marketing content with Claude on AWS Bedrock",
    ],
    tags: ['Agents', 'Apollo', 'Shopify', 'AWS Bedrock'],
    images: [],
  },
  {
    title: 'Financial Document Intelligence',
    kind: 'Grabsolve Infotech',
    description:
      'RAG and document classification over 50,000+ financial documents a month, with 90% classification accuracy and sub-second vector search on AWS and GCP.',
    useCase:
      "Finance teams receive thousands of documents every month, and sorting them or finding something inside them by hand is slow. This system classifies each document automatically and lets people search across all of them in under a second.",
    flow: [
      "Documents come in, more than 50,000 a month",
      "Each one is classified automatically, with 90% accuracy",
      "Its content is indexed for search",
      "People ask a question and get the answer from the right documents in under a second",
    ],
    tags: ['LangChain', 'ChromaDB', 'FAISS', 'AWS', 'GCP'],
    images: [],
  },
  {
    title: 'Industrial Anomaly Detection Pipeline',
    kind: 'Grabsolve Infotech',
    description:
      'TensorFlow autoencoder and PaDiM models with real-time GPU inference on 1,000+ products an hour, cutting manual inspection effort by 96%, with Docker deployment and automated threshold alerts.',
    useCase:
      "On a production line, checking every product for defects by eye is slow and things get missed. This pipeline checks each product automatically as it passes and raises an alert when one looks wrong.",
    flow: [
      "Images of each product on the line, over 1,000 an hour, go to the model",
      "The model has learned what a normal product looks like and highlights any area that differs",
      "Inference runs in real time on a GPU",
      "When the difference crosses a set threshold, an alert goes out",
    ],
    tags: ['TensorFlow', 'Autoencoder', 'PaDiM', 'Docker'],
    images: [img('p1-1', 2235, 1485), img('p1-2', 1500, 500), img('p1-3', 408, 442)],
  },
  {
    title: 'NeuralBlack: Medical Diagnostics AI',
    description:
      'A CNN model (99% precision) using ResNet50 and transfer learning for medical image classification, deployed with a responsive web interface for real-time diagnostics.',
    useCase:
      "Reading medical images takes expert time. NeuralBlack classifies medical images automatically to support faster diagnosis, through a simple web interface.",
    flow: [
      "Upload a medical image through the web interface",
      "The model, built on ResNet50 with transfer learning, classifies it",
      "The result shows in real time",
    ],
    tags: ['PyTorch', 'Computer Vision', 'ResNet50', 'Healthcare'],
    images: [img('p2-1', 512, 512), img('p2-2', 1321, 1101), img('p2-3', 1920, 967), img('p2-4', 387, 278)],
  },
  {
    title: 'YouTube Content Analysis Platform',
    description:
      'An interactive platform using custom LLMs and RAG for deep analysis of large-scale video content, with a real-time query pipeline for multimedia datasets.',
    useCase:
      "Long videos hold a lot of information, but finding one point can mean watching for hours. This platform lets you ask questions about video content and get answers drawn from what was said.",
    flow: [
      "Add the videos to analyse",
      "Their content is split into chunks and stored for search",
      "Ask a question",
      "Get an answer drawn from the relevant parts of the videos",
    ],
    tags: ['LangChain', 'RAG', 'Vector DB', 'Full-Stack'],
    images: [img('p3-1', 1024, 1024)],
  },
  {
    title: 'AI-Powered Stock Analysis Tool',
    description:
      'A Flask tool that aggregates data from multiple financial APIs to generate AI-driven investment reports for over 5,000 tickers.',
    useCase:
      "Understanding one stock means pulling data from many places. This tool gathers it automatically and writes an AI investment report for any of 5,000+ tickers.",
    flow: [
      "Pick a ticker",
      "The tool pulls data from several financial APIs",
      "AI turns that data into an investment report",
    ],
    tags: ['Flask', 'Groq', 'API Integration', 'FinTech'],
    images: [img('p4-1', 1065, 905), img('p4-2', 1116, 884), img('p4-3', 1045, 854), img('p4-4', 1033, 813)],
  },
  {
    title: 'Video Detection Summary Engine',
    description:
      'Processes video streams with YOLOv5 into per-frame JSON, summarises findings, picks key frames with maximum diversity and charts object frequency.',
    useCase:
      "Reviewing hours of video to find out what happened is tedious. This engine detects the objects in each frame, summarises what appeared and picks the key frames, so you can understand a video without watching all of it.",
    flow: [
      "Feed in a video stream",
      "YOLOv5 detects objects in every frame and saves the results as JSON",
      "The engine summarises the findings and picks the most varied key frames",
      "A chart shows how often each object appeared",
    ],
    tags: ['YOLOv5', 'Object Detection', 'Automation'],
    images: [img('p5-1', 1920, 1080), img('p5-2', 1920, 1080)],
  },
  {
    title: 'Model Comparison & Deployment',
    description:
      'Benchmarks object detection models (YOLOv5n vs YOLOv5s) on inference time and accuracy, with a fully containerised Docker deployment.',
    useCase:
      "Choosing a detection model means trading speed against accuracy. This project measures both for two YOLOv5 models, so the right one can be picked for the job, and packages it in Docker for deployment.",
    flow: [
      "Run both models on the same data",
      "Compare inference time and accuracy",
      "Deploy the chosen setup in a Docker container",
    ],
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
      'Multi-agent HR assistant on LangGraph, used by 10,000+ employees: a router and 5 dispatcher agents over 80+ tools and 350+ HR APIs, at 95% intent accuracy on a regression set re-run after every change.',
      'Real-time AI voice interviewer on LiveKit that has run 500+ candidate interviews, with interruption handling, turn-taking and fallback recovery, in multiple languages on Claude and Sarvam AI.',
      'Inbound and outbound appointment-booking calling agent that has handled 10,000+ calls, with real-time audio streaming and calendar integration.',
      'AI Email Radar, built solo in 1.5 weeks and now used by 1,500+ users, and an AI + human support chat that has resolved 15,000+ issues.',
    ],
  },
  {
    role: 'AI Engineer',
    org: 'Grabsolve Infotech',
    place: 'Ahmedabad',
    period: 'May 2024 – Sep 2025',
    points: [
      'RAG and document classification over 50,000+ financial documents a month, at 90% accuracy with sub-second vector search.',
      'Autoencoder and PaDiM defect detection with real-time GPU inference on 1,000+ products an hour, cutting manual inspection effort by 96%.',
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
