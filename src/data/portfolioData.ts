export type ProjectCategory = 'All' | 'AI & RAG' | 'DevOps & K8s' | 'Computer Vision';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: 'idea-generator' | 'rahbar' | 'image-forensics';
  index: string;
  name: string;
  shortName: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryTags: string[];
  tagline: string;
  visualCaption: string;
  problem: string;
  role: string;
  approach: string[];
  outcomes: string[];
  impactHeadline: string;
  impactSubtext: string;
  metrics: ProjectMetric[];
  tools: string[];
  githubUrl: string;
  featuredInCaseStudy?: boolean;
}

export interface HeroMetric {
  value: string;
  label: string;
  context: string;
}

export interface CaseStudyStage {
  id: string;
  code: string;
  title: string;
  summary: string;
  details: string[];
  verification: string;
}

export interface BenchmarkRow {
  metric: string;
  before: string;
  after: string;
  context: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Hassan Zahid',
  role: 'Software Engineer · AI Systems & DevOps',
  semesterContext: 'B.S. Software Engineering (5th Semester) · FAST-NUCES',
  location: 'Islamabad, Pakistan',
  timezone: 'PKT (UTC+5)',
  positioning:
    'I help teams ship and operate dependable software and AI applications through automated pipelines, clean data workflows, and practical DevOps engineering.',
  email: 'hassanabro2020@gmail.com',
  phone: '+92 343 8502971',
  linkedinUrl: 'https://www.linkedin.com/in/hassan-zahid-b20350385/',
  githubUrl: 'https://github.com/Hassan-Zahid110',
  resumeUrl: '/assets/aistudio/HASSAN_ZAHID_a8b8e390.pdf',
  availability: 'Open to Internships, Junior Engineering Roles & Freelance Projects',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '92.86%',
    label: 'Grounded RAG Recall@5',
    context: '100% citation validity & 166/166 automated checks passed on RAHBAR',
  },
  {
    value: '33.59 → 1.01',
    label: 'Scoring MAE Cut via QLoRA',
    context: '100% valid JSON & real evidence IDs on 60 hand-checked evaluations',
  },
  {
    value: '0 Critical CVEs',
    label: 'Hardened Docker & K8s',
    context: 'Eliminated 5 Trivy CRITICAL CVEs across 7 non-root containers',
  },
  {
    value: '~$0.0074',
    label: 'Per-Run Multi-Agent Cost',
    context: 'Zero-cost deterministic JSONL replay with 0.62 → 0.81 Recall@5 lift',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'idea-generator',
    index: '01',
    name: 'Idea Generator with Go / No-Go',
    shortName: 'Idea Generator (M1–M14)',
    category: 'AI & RAG',
    categoryTags: ['Multi-Agent AI', 'Hybrid RAG', 'QLoRA', 'DevOps'],
    tagline:
      'Multi-agent AI idea discovery and deterministic Go/No-Go evaluation system with DevOps and QLoRA pipelines.',
    visualCaption:
      '14-module (M1–M14) evaluation pipeline separating M6 Hybrid RAG & M10t QLoRA rubric scoring from pure-code M11 verdicts and M5 governed egress.',
    problem:
      'Students evaluating project or startup ideas often rely on inconsistent, unverified AI opinions without strict guardrails, reproducible scoring, or safe external data retrieval.',
    role: 'Co-developer (Member 1, @Hassan-Zahid110) working on multi-agent orchestration, deterministic verdict/evaluation logic, DevOps/containerization, and model evaluation.',
    approach: [
      'Separated LLM rubric scoring (M10) from deterministic verdict computation (M11) with hard gates, weighted totals, confidence abstention, 14 sensitivity runs, and What-If projections in pure code.',
      'Routed all external HTTP requests through a controlled tool layer (M5) enforcing domain allow-lists, SSRF protection, rate limiting, caching, prompt-injection stripping, and Kubernetes default-deny + allow-m5-internet-egress NetworkPolicies (Calico CNI).',
      'Combined BM25 lexical retrieval with gemini-embedding-2 semantic vectors using Reciprocal Rank Fusion (M6) across a 1,727-card knowledge base ingested from YC, Hacker News, and GitHub, paired with JSONL tracing, drift reports, and $0 deterministic replay (M13).',
      'Split deployment into 7 multi-stage, non-root Dockerfiles with esbuild upgraded to ^0.28.0 and npm/npx stripped from production runtime, wired into GitHub Actions and Jenkins quality gates (M14).',
      'Fine-tuned Qwen/Qwen2.5-3B-Instruct via 4-bit QLoRA on a Colab T4 GPU (366 examples, 3 epochs / 69 steps, loss 2.94 → 0.9373, 81.2% token accuracy) and evaluated scorer-lora-v2 on 60 hand-checked test examples (M10t).',
    ],
    outcomes: [
      'Raised Hybrid RAG Recall@5 from 0.62 to 0.81 on a 20-query retrieval benchmark.',
      'Improved scorer-lora-v2 valid JSON rate from 26.7% to 100% and real evidence_ids from 0% to 100% on 60 hand-checked test examples.',
      'Cut rubric scoring Mean Absolute Error (MAE) by 97%, from 33.594 down to 1.008.',
      'Eliminated 5 Trivy CRITICAL CVEs across 7 hardened non-root containers.',
      'Reached ~$0.0074 per-run execution cost with M13 JSONL tracing and zero-cost deterministic replay.',
    ],
    impactHeadline: 'Recall@5 lifted 0.62 → 0.81 · MAE cut 33.594 → 1.008',
    impactSubtext:
      '100% valid JSON & real evidence_ids, 5 Trivy CRITICAL CVEs eliminated, and ~$0.0074 per-run cost with zero-cost deterministic replay.',
    metrics: [
      { label: 'Recall@5', value: '0.62 → 0.81' },
      { label: 'Valid JSON', value: '26.7% → 100%' },
      { label: 'Scoring MAE', value: '33.59 → 1.01' },
      { label: 'Run Cost', value: '~$0.0074' },
    ],
    tools: [
      'TypeScript',
      'Python',
      'React',
      'Docker',
      'Kubernetes (kind + Calico CNI)',
      'GitHub Actions',
      'Jenkins',
      'PostgreSQL',
      'Redis',
      'BM25 + gemini-embedding-2 Hybrid RAG',
      'QLoRA (Qwen/Qwen2.5-3B-Instruct)',
    ],
    githubUrl: 'https://github.com/Hassan-Zahid110/SCD_Project',
    featuredInCaseStudy: true,
  },
  {
    id: 'rahbar',
    index: '02',
    name: 'RAHBAR — Grounded RAG on Kubernetes',
    shortName: 'RAHBAR RAGOps Platform',
    category: 'DevOps & K8s',
    categoryTags: ['Kubernetes', 'RAGOps', 'CI/CD Security'],
    tagline:
      'Grounded retrieval-augmented generation system on Kubernetes with dual-lifecycle RAGOps, hardened containers, and automated evaluation gates.',
    visualCaption:
      'Kubernetes kind cluster architecture decoupling batch OCR/quarantine CronJobs from hardened read-only API pods and automated 3-level evaluation gates.',
    problem:
      'Standard RAG and LLM workflows often suffer from ungrounded citations, stale or noisy documents, manual or brittle vector indexing, and weak deployment/security guardrails in production-like environments.',
    role: 'Co-developer & Lead Submitter (Member 1, @Hassan-Zahid110, Roll No. 24I-3011) alongside Faisal Memon (@faisalmemon353), contributing 45 commits (63%) across repository setup, ADRs, CI/CD pipelines, Kubernetes manifests, incremental indexing, and evaluation pipelines.',
    approach: [
      'Decoupled vector indexing into Kubernetes batch Jobs and CronJobs paired with a read-only API deployment.',
      'Hardened container security with runAsNonRoot: true, readOnlyRootFilesystem: true, drop: [ALL], default-deny NetworkPolicy, zero secrets in Git, and Trivy + kind cluster gates on pull requests.',
      'Implemented a dual-lifecycle RAGOps pipeline covering document ingestion (with pdfplumber & pytesseract OCR fallback), 4-check pre-chunking verification with quarantine routing, versioned data lake archival/rollback, incremental vector updates with Redis cache invalidation, a 3-level evaluation suite, and release gating.',
    ],
    outcomes: [
      'Achieved 92.86% overall Recall@5 on the golden benchmark (exceeding the >= 90% release gate).',
      'Delivered 100.0% Recall@5 on ordinary and version-sensitive queries, 100.0% citation validity, and 100.0% abstention correctness.',
      'Passed all 166 automated submission checks with 0 failures.',
      'Published SHA-tagged Docker Hub images (ac9fe5d) and completed green CD pipeline runs on kind.',
    ],
    impactHeadline: '92.86% Recall@5 · 100% citation validity · 166/166 checks passed',
    impactSubtext:
      '100% Recall@5 on ordinary and version-sensitive queries, 100% abstention correctness, and green SHA-tagged CD pipelines on kind.',
    metrics: [
      { label: 'Overall Recall@5', value: '92.86%' },
      { label: 'Citation Validity', value: '100%' },
      { label: 'CI Checks', value: '166 / 166' },
      { label: 'Lead Commits', value: '63% (45)' },
    ],
    tools: [
      'Kubernetes (kind)',
      'Docker',
      'Docker Hub',
      'GitHub Actions',
      'ChromaDB',
      'Redis',
      'Python (pdfplumber, pytesseract)',
      'Stub / Ollama / Groq LLM Providers',
      'Trivy',
    ],
    githubUrl: 'https://github.com/Hassan-Zahid110/rahbar',
  },
  {
    id: 'image-forensics',
    index: '03',
    name: 'Image Manipulation Detection System',
    shortName: 'Image Forensics & ELA',
    category: 'Computer Vision',
    categoryTags: ['Computer Vision', 'Deep Learning', 'Web App'],
    tagline:
      'Web-based image forensics application with ELA visualization to assess whether uploaded images are authentic or potentially manipulated.',
    visualCaption:
      'End-to-end forensic screening pipeline combining JPG/JPEG/PNG validation, Error Level Analysis (ELA) residual maps, and Custom CNN + MobileNetV2 classification.',
    problem:
      'Journalists, researchers, students, and everyday users who receive digital images need an accessible preliminary tool to investigate potential image manipulation, view confidence and Error Level Analysis (ELA) visuals, and export a summary report.',
    role: 'Team member (Hassan, 24I-3011) alongside Salman Ahmed (I243004) and Faisal Memon (24I-3032) on Group 23’s software engineering project.',
    approach: [
      'Built an accessible web workflow where users open the app, upload a JPG, JPEG, or PNG image file, and have the input validated and preprocessed automatically.',
      'Ran uploaded images through trained Custom CNN and MobileNetV2 deep learning models trained on CASIA v1.0 and CASIA v2.0 datasets to classify images as Authentic or Potentially Manipulated with a confidence score.',
      'Generated an Error Level Analysis (ELA) residual compression visualization and enabled users to inspect results side by side and download a forensic summary report.',
    ],
    outcomes: [
      'Delivered an end-to-end preliminary image forensics workflow accessible to non-technical reviewers.',
      'Combined dual-model deep learning prediction (Custom CNN + MobileNetV2 trained on CASIA v1.0 & v2.0) with transparent confidence scoring.',
      'Paired automated classification with human-verifiable visual ELA inspection and downloadable forensic reporting.',
    ],
    impactHeadline: 'End-to-end forensic screening with visual ELA & report export',
    impactSubtext:
      'Combines Custom CNN + MobileNetV2 classification (CASIA v1.0 & v2.0) with Error Level Analysis visualization and downloadable reporting.',
    metrics: [
      { label: 'Models', value: 'CNN + MobileNetV2' },
      { label: 'Datasets', value: 'CASIA v1 & v2' },
      { label: 'Forensic View', value: 'Visual ELA' },
      { label: 'Output', value: 'Report Export' },
    ],
    tools: [
      'Python',
      'Custom CNN',
      'MobileNetV2',
      'Error Level Analysis (ELA)',
      'CASIA v1.0 & CASIA v2.0',
      'Web Application (JPG/JPEG/PNG Upload & Report Download)',
    ],
    githubUrl: 'https://github.com/Salman-ahmed-2/image-manipulation-detection',
  },
];

export const CASE_STUDY = {
  projectName: 'Idea Generator with Go / No-Go',
  repoLabel: 'Hassan-Zahid110/SCD_Project',
  githubUrl: 'https://github.com/Hassan-Zahid110/SCD_Project',
  context:
    'Built as a collaborative Software Construction and Development platform helping engineering students turn raw startup, course, and portfolio ideas into auditable GO, PIVOT, NO-GO, or INSUFFICIENT_EVIDENCE verdicts across a 14-module (M1–M14) architecture backed by 1,727 ingested YC, Hacker News, and GitHub cards.',
  challenge:
    'Unconstrained LLM pipelines hallucinate verdicts, break JSON schemas, leak ungrounded citations, expose outbound network egress to prompt injection or SSRF, and ship heavy container images carrying critical security vulnerabilities.',
  strategy:
    'Enforce strict architectural separation between probabilistic LLM rubric scoring (M10) and deterministic verdict code (M11), lock external internet access behind a single governed proxy (M5) with Kubernetes NetworkPolicies, upgrade retrieval to Hybrid RAG (M6), harden container CI/CD (M14), and validate QLoRA fine-tuning (M10t) against hand-checked benchmarks.',
  lessonLearned:
    'Keeping decision rules deterministic and auditable—while pairing retrieval and container guardrails with concrete evaluation benchmarks—makes multi-agent AI systems far more reliable and deployable than relying on raw prompt outputs alone.',
  stages: [
    {
      id: 'deterministic-verdict',
      code: 'Module M11',
      title: 'Deterministic Verdict Engine',
      summary: 'Removed final decision-making authority from the LLM and moved it into pure, testable code.',
      details: [
        'Implemented deterministic hard gates, weighted rubric totals, and explicit confidence abstention rules.',
        'Added 14 sensitivity runs and What-If scenario projections so users can audit exactly what changes a verdict from PIVOT to GO.',
      ],
      verification: '100% reproducible GO / PIVOT / NO-GO / INSUFFICIENT_EVIDENCE outcomes',
    },
    {
      id: 'governed-egress',
      code: 'Module M5 + Calico',
      title: 'Zero-Trust Outbound Tool Layer',
      summary: 'Contained external web retrieval behind a single audited exit point on Kubernetes.',
      details: [
        'Enforced domain allow-lists, SSRF guards, rate limiting, response caching, and prompt-injection stripping on all outbound HTTP calls.',
        'Backed application rules at the cluster layer with default-deny-egress plus allow-m5-internet-egress Kubernetes NetworkPolicies.',
      ],
      verification: 'Zero direct pod-to-internet egress outside M5 proxy',
    },
    {
      id: 'hybrid-rag',
      code: 'Modules M6 + M13',
      title: 'Hybrid RAG & Deterministic Replay',
      summary: 'Upgraded retrieval accuracy and added full cost and drift observability.',
      details: [
        'Fused BM25 lexical search with gemini-embedding-2 semantic vectors via Reciprocal Rank Fusion over 1,727 YC, HN, and GitHub cards.',
        'Built JSONL execution tracing, drift reporting, and zero-cost deterministic replay in M13.',
      ],
      verification: 'Recall@5 lifted from 0.62 to 0.81 · ~$0.0074 per full run',
    },
    {
      id: 'hardened-cicd',
      code: 'Module M14',
      title: 'Hardened Containers & Quality Gates',
      summary: 'Eliminated critical image vulnerabilities and automated release verification.',
      details: [
        'Split builds into 7 multi-stage, non-root Dockerfiles, upgraded esbuild to ^0.28.0, and stripped npm/npx from production runtime layers.',
        'Wired Trivy vulnerability scans and automated verification gates into both GitHub Actions and Jenkins.',
      ],
      verification: '5 Trivy CRITICAL CVEs eliminated across 7 hardened containers',
    },
    {
      id: 'qlora-finetuning',
      code: 'Module M10t',
      title: '4-Bit QLoRA Rubric Scorer',
      summary: 'Fine-tuned a compact open-weight model to reliably emit strict JSON and grounded evidence.',
      details: [
        'Trained Qwen/Qwen2.5-3B-Instruct via 4-bit QLoRA on a Colab T4 GPU (366 examples, 3 epochs / 69 steps).',
        'Reduced training loss from 2.94 to 0.9373 with 81.2% token accuracy and benchmarked scorer-lora-v2 on 60 hand-checked test examples.',
      ],
      verification: 'Valid JSON 26.7% → 100% · Real evidence_ids 0% → 100% · MAE 33.594 → 1.008',
    },
  ] as CaseStudyStage[],
  benchmarks: [
    {
      metric: 'Hybrid RAG Recall@5',
      before: '0.62',
      after: '0.81',
      context: '20-query retrieval benchmark (BM25 + gemini-embedding-2 RRF)',
    },
    {
      metric: 'Scorer Valid JSON Rate',
      before: '26.7%',
      after: '100.0%',
      context: 'scorer-lora-v2 evaluated on 60 hand-checked test examples',
    },
    {
      metric: 'Grounded Evidence IDs',
      before: '0.0%',
      after: '100.0%',
      context: 'Eliminated fabricated citations in rubric output',
    },
    {
      metric: 'Rubric Scoring MAE',
      before: '33.594',
      after: '1.008',
      context: '97% reduction in mean absolute error after QLoRA fine-tuning',
    },
    {
      metric: 'Container Security (Trivy)',
      before: '5 CRITICAL',
      after: '0 CRITICAL',
      context: '7 multi-stage non-root Dockerfiles with runtime hardening',
    },
    {
      metric: 'Pipeline Execution Cost',
      before: 'Uncapped',
      after: '~$0.0074 / run',
      context: 'Tracked via M13 JSONL tracing with $0 deterministic replay',
    },
  ] as BenchmarkRow[],
};

export const ABOUT = {
  summaryParagraphs: [
    'I am a 5th-semester B.S. Software Engineering student at FAST-NUCES Islamabad with 1–2 years of hands-on experience building dependable AI applications, RAGOps pipelines, and containerized infrastructure.',
    'Most recently, I interned as a Junior Software Engineering Intern at Qonkar Technologies, shipping production HTML, CSS, and JavaScript web features alongside experienced engineers.',
    'My work sits at the intersection of applied ML and practical DevOps—turning unpredictable LLM prototypes into observable, security-hardened systems backed by Kubernetes, CI/CD quality gates, and reproducible evaluation benchmarks.',
  ],
  experience: [
    {
      role: 'Junior Software Engineering Intern',
      organization: 'Qonkar Technologies',
      period: 'July 2025 – August 2025',
      summary:
        'Contributed to real-world web development projects using HTML, CSS, and JavaScript within a collaborative delivery team.',
    },
    {
      role: 'B.S. in Software Engineering (5th Semester)',
      organization: 'FAST — National University of Computer & Emerging Sciences, Islamabad',
      period: '2024 – Present',
      summary:
        'Head Media at Software Engineering Society (SES), Secretary Media at FAST Gaming Club (FGC), and Officer Logistics for NASCON 2026.',
    },
  ],
  certifications: [
    { title: 'Prompting Essentials', issuer: 'Google' },
    { title: 'RoadMap to Project Management', issuer: '10Pearls' },
  ],
  community: [
    'Student Volunteer · PathFinders International',
    'Guest of Honor Volunteer · DataFest 2025',
    'Logistics Volunteer · NASCON',
    'Event Organiser · IEEE',
  ],
  languages: ['English', 'Urdu', 'Sindhi'],
};

export const STRENGTHS = [
  {
    index: '01',
    title: 'Troubleshooting complex production issues',
    detail:
      'Isolating root causes across container networking, retrieval pipelines, and build gates instead of patching surface symptoms.',
  },
  {
    index: '02',
    title: 'Turning messy data into clear insights',
    detail:
      'Building pre-chunking verification, quarantine routing, and reproducible benchmarks that convert noisy corpora into grounded evidence.',
  },
  {
    index: '03',
    title: 'Automating repetitive workflows',
    detail:
      'Replacing brittle manual indexing and deployment steps with CronJobs, GitHub Actions, Jenkins, and n8n pipelines.',
  },
  {
    index: '04',
    title: 'Building strong stakeholder relationships',
    detail:
      'Communicating clear trade-offs across cross-functional engineering teams, student societies, and large-scale tech events.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'AI Engineering & Applied ML',
    description: 'Grounded retrieval, model adaptation, evaluation suites, and vision models.',
    items: [
      'RAG & Hybrid Retrieval (BM25 + Embeddings)',
      'QLoRA Fine-Tuning (Qwen2.5)',
      'Prompt Engineering',
      'Custom CNN & MobileNetV2',
      'Claude, Gemini, GPT & DeepSeek',
      'Google Colab & Kaggle',
    ],
  },
  {
    index: '02',
    title: 'DevOps, Kubernetes & RAGOps',
    description: 'Hardened containers, cluster policies, security gates, and workflow automation.',
    items: [
      'Docker (Multi-Stage & Non-Root)',
      'Kubernetes (kind & Calico CNI)',
      'GitHub Actions & Jenkins CI/CD',
      'Trivy Security Scanning',
      'n8n Workflow Automation',
      'Incremental Indexing & Cache Invalidation',
    ],
  },
  {
    index: '03',
    title: 'Languages, Web & Data Stores',
    description: 'Full-stack application delivery and structured/vector persistence.',
    items: [
      'TypeScript & React',
      'Python (pdfplumber, pytesseract)',
      'C++',
      'SQL (PostgreSQL & MySQL)',
      'Redis & ChromaDB',
      'HTML & CSS',
    ],
  },
  {
    index: '04',
    title: 'Developer Tooling & Prototyping',
    description: 'Modern AI-assisted engineering workflows and visual communication.',
    items: [
      'GitHub & GitHub Desktop',
      'Claude Code, Codex & Antigravity',
      'Rapid Prototyping',
      'Canva & Media Direction',
    ],
  },
];
