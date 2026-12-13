export const PERSONAL_INFO = {
  name: 'Swagat Panda',
  shortName: 'SWAGAT',
  role: 'Creative Developer & AI Builder',
  github: 'https://github.com/swagat06-git',
  linkedin: 'https://www.linkedin.com/in/swagat-panda-0a9b9a383/',
  instagram: 'https://www.instagram.com/lookslikeswagat/',
  email: 'pandaswagat89@gmail.com',
  headline: 'Building digital experiences beyond the ordinary.',
  subheadline:
    "I'm Swagat — a developer passionate about building innovative software, exploring AI, and turning ambitious ideas into real-world products.",
};

export interface SchoolEducation {
  level: string;
  score: string;
  accent: 'green' | 'pink';
}

export const SCHOOL_EDUCATION: SchoolEducation[] = [
  {
    level: 'Class 10',
    score: '96.4%',
    accent: 'green',
  },
  {
    level: 'Class 12',
    score: '94.2%',
    accent: 'pink',
  },
];

export const UNDERGRADUATE_EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech)',
  institution: 'National Institute of Technology, Rourkela',
  status: 'Currently pursuing',
  cgpa: '9.30',
  graduationYear: '2029',
};

export interface FlagshipProject {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  architecture: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  accentColor: 'cyan' | 'violet';
  visualStats: { label: string; value: string }[];
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    number: '01',
    id: 'shuraksha',
    title: 'Shuraksha',
    subtitle: 'AI-Assisted Disaster Reporting & Emergency Response Platform',
    description:
      'A centralized disaster-management platform engineered to help citizens report emergencies in real time and empower response authorities to prioritize, coordinate, and deploy relief resources efficiently across floods, cyclones, landslides, and fires.',
    problem:
      'During active disasters, emergency teams receive fragmented, incomplete reports across disconnected channels, making rapid severity triage and resource allocation difficult when infrastructure is strained.',
    architecture:
      'Built with React, TypeScript, and TanStack Router/Start on the frontend, paired with interactive Leaflet & heatmap geospatial visualizations, Firebase & Firebase Admin for real-time incident state, Twilio for communication workflows, and Cloudinary for field photo uploads.',
    highlights: [
      'Citizen GPS & interactive map-based emergency reporting with optional field photographs',
      'Four-tier incident severity assessment (Low, Moderate, High, Critical) factoring injuries & rescue needs',
      'Authority Command Dashboard for real-time triage, priority filtering, and response tracking',
      'Resource coordination module tracking shelters, response teams, supplies, and evacuation assets',
    ],
    tech: [
      'TypeScript',
      'React',
      'TanStack Router',
      'Tailwind CSS',
      'Leaflet & Heatmaps',
      'Firebase',
      'Twilio',
      'Cloudinary',
      'Recharts',
      'Zod',
    ],
    githubUrl: 'https://github.com/swagat06-git/Shuraksha',
    liveUrl: 'https://shuraksha-sih.vercel.app',
    accentColor: 'cyan',
    visualStats: [
      { label: 'User Roles', value: 'Citizen & Authority' },
      { label: 'Severity Tiers', value: '4-Level Triage' },
      { label: 'Geospatial', value: 'Live GPS + Heatmaps' },
    ],
  },
  {
    number: '02',
    id: 'voxcegen',
    title: 'VoxceGen',
    subtitle: 'Autonomous Voice Screening & Candidate Evaluation Platform',
    description:
      'An end-to-end conversational AI voice screening and candidate intelligence platform powered by the Gnani.ai Vachana speech & LLM stack, enabling recruiters to launch multilingual voice interviews from prompts or PDFs and review automated evaluations.',
    problem:
      'Early-stage candidate screening is time-intensive, language-constrained, and inconsistent, while manual note-taking makes structured comparison across applicants slow.',
    architecture:
      'Architected on Next.js 16 with Clerk authentication, Supabase PostgreSQL, and Prisma ORM, integrating Gnani.ai Vachana (prisma-v3.0 STT, timbre-v3.0 TTS, vachana-vc-v1 voice cloning, evon-v3.5 LLM) alongside server-side PDF parsing via pdfjs-dist.',
    highlights: [
      'Prompt & PDF-driven interview question generation from resumes or role briefs',
      'Multilingual voice screening with indic-auto detection across English & 9 Indian languages',
      '10 Gnani Timbre preset voices plus custom speaker-embedding voice cloning',
      'Adaptive real-time turn engine with automated post-call scoring, sentiment & transcript analytics',
    ],
    tech: [
      'Next.js 16',
      'TypeScript',
      'Gnani.ai Vachana',
      'Supabase',
      'PostgreSQL',
      'Prisma',
      'Clerk Auth',
      'Framer Motion',
      'PDF.js',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/swagat06-git/VoxceGen',
    liveUrl: 'https://voxce-gen.vercel.app',
    accentColor: 'violet',
    visualStats: [
      { label: 'Languages', value: '10+ (indic-auto)' },
      { label: 'Voice Engine', value: 'STT + TTS + Cloning' },
      { label: 'Analytics', value: 'Auto Score & Sentiment' },
    ],
  },
];

export interface OtherProject {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  category: string;
}

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: 'ATLAS — FSOC Target Tracking',
    tagline: 'AI Virtual Camera & Beacon Localization',
    description:
      'Autonomous Target Localization and Acquisition System for Free Space Optical Communication terminals, combining a PyTorch/OpenCV vision detector, Kalman tracker, FastAPI backend, and a React/TypeScript control interface.',
    tech: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'TypeScript', 'React'],
    githubUrl: 'https://github.com/swagat06-git/tracking-system',
    liveUrl: 'https://atlas-henna-nu.vercel.app',
    category: 'AI & Computer Vision',
  },
  {
    title: 'Loan Default & Credit Risk Dashboard',
    tagline: 'ML Risk Scoring on 2M+ LendingClub Loans',
    description:
      'Interactive credit risk analytics and live applicant default-scoring tool built on LendingClub historical loan data with scikit-learn, Pandas, Plotly, and Streamlit.',
    tech: ['Python', 'scikit-learn', 'Pandas', 'Plotly', 'Streamlit'],
    githubUrl: 'https://github.com/swagat06-git/loan-risk-dashboard',
    liveUrl: 'https://loan-risk-dashboard-sp.streamlit.app',
    category: 'Data & Machine Learning',
  },
  {
    title: "FINVERSE '26",
    tagline: 'Finance Club, NIT Rourkela Platform',
    description:
      'Official digital experience for the Finance Club at NIT Rourkela, crafted with GSAP motion choreography, TanStack Router, Tailwind CSS, and Supabase.',
    tech: ['TypeScript', 'React', 'GSAP', 'TanStack Router', 'Supabase'],
    githubUrl: 'https://github.com/swagat06-git/finance-website',
    liveUrl: 'https://finance-website-steel.vercel.app',
    category: 'Web Experience',
  },
  {
    title: '3D Solar System',
    tagline: 'Interactive WebGL Planetary Simulation',
    description:
      'Real-time 3D solar system explorer rendered in the browser using Three.js, React, and Tailwind CSS.',
    tech: ['JavaScript', 'React', 'Three.js', 'Tailwind CSS'],
    githubUrl: 'https://github.com/swagat06-git/Solar-System',
    category: 'Creative 3D',
  },
  {
    title: 'C++ Banking & Loan Engine',
    tagline: 'Systems Programming & Audit Architecture',
    description:
      'Multi-account banking simulation in C++ supporting savings interest, overdraft-protected checking, loan management, and timestamped transaction audit trails.',
    tech: ['C++', 'OOP', 'File I/O'],
    githubUrl: 'https://github.com/swagat06-git/BankingSystem',
    category: 'Systems & Core',
  },
];

export interface TechCategory {
  title: string;
  accent: 'cyan' | 'violet' | 'pink';
  items: { name: string; context: string }[];
}

export const TECH_STACK_CATEGORIES: TechCategory[] = [
  {
    title: 'Programming Languages',
    accent: 'cyan',
    items: [
      { name: 'TypeScript', context: 'Shuraksha, VoxceGen, ATLAS UI' },
      { name: 'Python', context: 'ATLAS CV/ML, Credit Risk, Games' },
      { name: 'JavaScript', context: 'Solar System 3D, Web Tooling' },
      { name: 'C++', context: 'BankingSystem, Text Editor' },
      { name: 'C', context: 'Pacman, Systems Utilities' },
      { name: 'SQL / PLpgSQL', context: 'VoxceGen, FINVERSE' },
    ],
  },
  {
    title: 'Frontend Development',
    accent: 'violet',
    items: [
      { name: 'React', context: 'Core UI across web apps' },
      { name: 'Next.js 16', context: 'VoxceGen App Router & Actions' },
      { name: 'Tailwind CSS', context: 'Design systems & responsive UI' },
      { name: 'TanStack Router & Query', context: 'Shuraksha, ATLAS, FINVERSE' },
      { name: 'Framer Motion & GSAP', context: 'VoxceGen, FINVERSE animations' },
      { name: 'Three.js & Leaflet', context: '3D Solar System, Shuraksha maps' },
      { name: 'Radix UI / shadcn/ui', context: 'Accessible component primitives' },
    ],
  },
  {
    title: 'Backend Development',
    accent: 'cyan',
    items: [
      { name: 'FastAPI & Uvicorn', context: 'ATLAS tracking API' },
      { name: 'Next.js Server Actions', context: 'VoxceGen backend & PDF parsing' },
      { name: 'Nitro', context: 'TanStack Start server runtime' },
      { name: 'Prisma ORM', context: 'VoxceGen database layer' },
      { name: 'Clerk Auth', context: 'VoxceGen recruiter auth' },
      { name: 'Firebase Admin & Twilio', context: 'Shuraksha alerts & backend' },
    ],
  },
  {
    title: 'AI / Machine Learning',
    accent: 'pink',
    items: [
      { name: 'PyTorch & Torchvision', context: 'ATLAS beacon detection' },
      { name: 'OpenCV & SciPy', context: 'ATLAS CV pipeline & Kalman filter' },
      { name: 'scikit-learn', context: 'Loan default risk modeling' },
      { name: 'Gnani.ai Vachana', context: 'VoxceGen STT, TTS, Voice Clone, LLM' },
      { name: 'OpenAI SDK', context: 'VoxceGen AI orchestration' },
    ],
  },
  {
    title: 'Databases & Data Engineering',
    accent: 'violet',
    items: [
      { name: 'Supabase PostgreSQL', context: 'VoxceGen, FINVERSE' },
      { name: 'Firebase', context: 'Shuraksha real-time data' },
      { name: 'Pandas & NumPy', context: 'Credit risk & CV pipelines' },
      { name: 'Plotly & Recharts', context: 'Interactive data visualizations' },
      { name: 'Streamlit', context: 'Loan Risk Dashboard' },
      { name: 'Cloudinary', context: 'Shuraksha media storage' },
    ],
  },
  {
    title: 'Developer Tools & Platforms',
    accent: 'cyan',
    items: [
      { name: 'Vercel', context: 'Production web deployments' },
      { name: 'Render & Streamlit Cloud', context: 'API & ML app hosting' },
      { name: 'Vite', context: 'Fast frontend build tooling' },
      { name: 'Git & GitHub', context: 'Version control across 18+ repos' },
      { name: 'Bun / Yarn / npm', context: 'Package & runtime management' },
      { name: 'Biome, ESLint & Prettier', context: 'Code quality & formatting' },
    ],
  },
];

export interface MilestoneItem {
  type: 'Hackathon' | 'Project Milestone' | 'Certification' | 'Experience';
  title: string;
  organization: string;
  timeframe: string;
  summary: string;
  editable?: boolean;
}

// Grounded in observed repositories; additional personal dates/awards left cleanly editable.
export const MILESTONES: MilestoneItem[] = [
  {
    type: 'Hackathon',
    title: 'Shuraksha — Smart India Hackathon (SIH) Build',
    organization: 'AI-Assisted Disaster Reporting & Response',
    timeframe: 'Add Date / Round',
    summary:
      'Engineered an end-to-end citizen & authority disaster coordination platform with geospatial heatmaps and 4-tier severity triage (deployed on Vercel).',
    editable: true,
  },
  {
    type: 'Project Milestone',
    title: 'VoxceGen — Gnani.ai Voice Screening Platform',
    organization: 'Autonomous Voice & LLM Evaluation',
    timeframe: 'Add Date / Event',
    summary:
      'Built a multilingual AI voice interviewer supporting 10+ Indian languages, custom voice cloning, and automated post-call candidate analytics.',
    editable: true,
  },
  {
    type: 'Project Milestone',
    title: "FINVERSE '26 — Finance Club Platform",
    organization: 'NIT Rourkela',
    timeframe: '2026',
    summary:
      'Developed the official digital experience for the Finance Club at NIT Rourkela using React, TypeScript, GSAP, and Supabase.',
    editable: true,
  },
  {
    type: 'Certification',
    title: 'Add Your Certifications & Awards',
    organization: 'Editable Placeholder',
    timeframe: 'YYYY',
    summary:
      'Update src/data/portfolio.ts with verified hackathon placements, internships, academic milestones, and technical certifications.',
    editable: true,
  },
];
