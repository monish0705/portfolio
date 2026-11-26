import { site } from './site';
import { type ProjectInput, validateProjects, visibleProjects } from './schema';

const entries: ProjectInput[] = [
  {
    id: 'samay',
    slug: 'samay-farmer-decision-support',
    repoName: 'samay_colossus',
    title: 'SAMAY — Cash-Aware Farmer Sell/Hold Engine',
    tagline: 'Constraint-governed agricultural decision support & tripartite trading network',
    shortDescription:
      'Deterministic sell-or-hold decision support comparing APMC & private mandi net proceeds after freight, fees, storage, and spoilage limits.',
    fullDescription:
      'SAMAY (ಸಮಯ — "The Right Time to Decide") helps Karnataka farmers weigh immediate household cash needs against storage costs, crop shelf-life limits, and inter-mandi spatial arbitrage across APMC mandis, private mandis, and private buyers.',
    category: 'Backend & Optimization',
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'Vite', 'Decimal Arithmetic', 'Optimization'],
    status: 'deployed',
    featured: true,
    published: true,
    displayOrder: 1,
    proofMetric: '202 backend + 45 frontend tests passed',
    githubUrl: 'https://github.com/monish0705/samay_colossus',
    liveDemoUrl: 'https://samay-colossus.vercel.app',
    problem:
      'Farmers regularly face a high-stakes cashflow dilemma: selling immediately at local prices versus holding crops in storage while risking spoilage, storage fees, and price swings across regional mandis.',
    solution:
      'Built a constraint-governed optimization engine using Python Decimal arithmetic (avoiding floating-point drift) that enforces cash requirements, storage capacity, and shelf-life thresholds while calculating net proceeds across mandis after freight and commission fees.',
    architecture: {
      kind: 'optimization',
      label: 'Constraint-governed decision & arbitrage pipeline',
      nodes: [
        {
          title: 'Farmer Inputs',
          description: 'Crop, volume, cash need & shelf-life',
          detail: 'Validates crop lot quantity, immediate liquidity constraints, storage availability, and spoilage horizon with strict typed contracts.',
        },
        {
          title: 'Mandi Feed',
          description: 'APMC, private mandi & buyer quotes',
          detail: 'Normalizes regional market prices, distance-based freight rates, and mandi commission rules across Karnataka markets.',
        },
        {
          title: 'Decimal Engine',
          description: 'Exact financial net-proceeds math',
          detail: 'Uses Python Decimal arithmetic to compute net proceeds after transport, handling, and storage decay without binary float rounding errors.',
        },
        {
          title: 'Constraint Gate',
          description: 'Cash, storage & spoilage bounds',
          detail: 'Prunes infeasible hold strategies that violate immediate cash minimums or exceed safe crop shelf-life limits.',
        },
        {
          title: 'Risk Rule',
          description: 'Sell-now vs hold recommendation',
          detail: 'Produces transparent sell/hold splits with uncertainty left explicit rather than hiding assumptions behind opaque scores.',
        },
        {
          title: 'Bilingual UI',
          description: 'Farmer & tripartite trader modes',
          detail: 'React + TypeScript frontend presenting clear ledger breakdowns for farmers and tripartite market participants.',
        },
      ],
    },
    keyFeatures: [
      'Constraint-governed sell/hold recommendation engine using exact Decimal arithmetic.',
      'Inter-mandi spatial arbitrage comparing net proceeds after freight, fees, and storage costs.',
      'Dual persona experience: Farmer Mode (bilingual journey) and Business Mode (APMC, Private Mandi, Private Buyer).',
      'Explicit uncertainty modeling instead of false precision.',
    ],
    implemented: [
      'FastAPI backend optimization engine and typed Pydantic schemas.',
      'React 19 + TypeScript + Vite frontend deployed on Vercel.',
      'Comprehensive test coverage: 202 backend pytest cases and 45 frontend Vitest specs.',
    ],
    technicalChallenges: [
      'Preventing cumulative floating-point inaccuracies across multi-step freight, commission, and storage ledger equations.',
      'Modeling hard cash-need constraints cleanly alongside stochastic price/spoilage trade-offs.',
    ],
    decisionsAndTradeoffs: [
      'Chose Python Decimal over standard float for all monetary and weight calculations to guarantee ledger auditability.',
      'Kept risk rules deterministic and inspectable so every recommendation traces back to explicit inputs.',
    ],
    results: [
      '202 backend automated tests passing.',
      '45 frontend automated tests passing.',
      'Deployed live web experience at samay-colossus.vercel.app.',
    ],
    caseStudySections: [
      {
        heading: 'Why deterministic math matters',
        body: 'In agricultural commerce, recommending a farmer hold perishable produce when cash liquidity or spoilage windows are tight carries real financial risk. SAMAY treats constraints as hard invariants before optimizing net proceeds.',
      },
    ],
  },
  {
    id: 'screenwise',
    slug: 'screenwise-resume-interview-rag',
    repoName: 'AI-Document-Intelligence-',
    title: 'Screenwise — Resume-Aware Technical Interview App',
    tagline: 'Source-grounded RAG technical interview engine with verifiable passage citations',
    shortDescription:
      'Page-preserving 220-word chunking, role-filtered top-4 Qdrant retrieval, schema-validated JSON questions, and persisted retrieval traces.',
    fullDescription:
      'Screenwise is a resume-aware technical interview platform built for applied-AI evaluation. Candidates upload PDF or text resumes, select an engineering role, and answer tailored questions where every prompt is strictly grounded in cited resume passages.',
    category: 'AI applications',
    technologies: ['Python', 'FastAPI', 'React', 'Vite', 'Qdrant', 'SQLite', 'OpenAI'],
    status: 'completed',
    featured: true,
    published: true,
    displayOrder: 2,
    proofMetric: 'Verified source citations + failure-mode tests',
    githubUrl: 'https://github.com/monish0705/AI-Document-Intelligence-',
    problem:
      'Generic LLM interview generators frequently invent resume claims or generate off-topic questions without any traceable link back to the candidate’s actual document.',
    solution:
      'Implemented page-preserving 220-word chunking with 45-word overlap, role-filtered top-4 vector retrieval in local Qdrant, and schema-validated JSON output that rejects any question referencing source IDs absent from the retrieved context.',
    architecture: {
      kind: 'retrieval',
      label: 'Source-grounded retrieval & citation verification pipeline',
      nodes: [
        {
          title: 'Resume Parser',
          description: 'PDF & text extraction with page bounds',
          detail: 'Extracts text while preserving page provenance so every generated question maps cleanly back to exact document locations.',
        },
        {
          title: '220w Chunker',
          description: '45-word overlap sliding window',
          detail: 'Splits resumes into 220-word passages with 45-word overlap to retain context across project and experience boundaries.',
        },
        {
          title: 'Qdrant Top-4',
          description: 'Role-filtered vector similarity search',
          detail: 'Indexes passage embeddings in local Qdrant and retrieves the top-4 role-relevant chunks per interview turn.',
        },
        {
          title: 'Schema Gate',
          description: 'Structured JSON + source-ID guard',
          detail: 'Validates LLM responses against a strict JSON schema and rejects any output citing source IDs missing from the retrieved top-4 context.',
        },
        {
          title: 'SQLite Trace',
          description: 'Sessions, answers & retrieval logs',
          detail: 'Persists interview sessions, candidate submissions, and exact retrieved passage IDs for post-interview audit.',
        },
        {
          title: 'React Client',
          description: 'Side-by-side question & citation view',
          detail: 'Exposes the exact source passages behind every question, plus a clearly labeled offline fallback mode for deterministic local testing.',
        },
      ],
    },
    keyFeatures: [
      'Page-preserving 220-word chunks with 45-word overlap.',
      'Role-filtered top-4 retrieval via Qdrant.',
      'Strict citation verification rejecting hallucinated source IDs.',
      'Full session persistence and retrieval trace inspection in SQLite.',
    ],
    implemented: [
      'FastAPI backend with OpenAI embeddings/LLM mode and deterministic offline demo fallback.',
      'Local Qdrant vector store + SQLite relational persistence.',
      'Automated tests covering session persistence, stale submission handling, and provider failure recovery.',
    ],
    technicalChallenges: [
      'Ensuring the model never cites fabricated or out-of-context chunk IDs.',
      'Handling stale client submissions and upstream LLM provider timeouts gracefully.',
    ],
    decisionsAndTradeoffs: [
      'Built a deterministic offline mode alongside OpenAI mode so reviewers can verify uploads, retrieval, and persistence without API credentials.',
      'Rejected ungrounded generations at the schema boundary rather than silently displaying unverified questions.',
    ],
    results: [
      'Every generated question exposes verifiable source passages.',
      'Automated test suite covers persistence, stale submissions, and provider failures.',
    ],
  },
  {
    id: 'clinic',
    slug: 'clinic-whatsapp-automation',
    repoName: 'clinic_automation',
    title: 'Clinic Automation — WhatsApp Appointment Assistant',
    tagline: 'Deterministic state machine & concurrency-safe booking backend for clinics',
    shortDescription:
      'Production-oriented FastAPI + PostgreSQL WhatsApp assistant with atomic booking protection, signed webhooks, and 24h/2h reminder workers.',
    fullDescription:
      'An enterprise-oriented WhatsApp appointment platform built with FastAPI and PostgreSQL to automate patient booking, rescheduling, cancellations, doctor availability checks, and timed reminders while guaranteeing zero double-booking.',
    category: 'Automation',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Meta WhatsApp', 'Twilio', 'Pytest', 'Docker'],
    status: 'deployed',
    featured: true,
    published: true,
    displayOrder: 3,
    proofMetric: '27 pytest tests passed (webhooks, idempotency, reminders)',
    githubUrl: 'https://github.com/monish0705/clinic_automation',
    liveDemoUrl: 'https://clinicflow.sbs',
    problem:
      'Small and medium clinics lose hours to phone/WhatsApp scheduling chaos, where ambiguous patient messages and concurrent requests easily trigger missed details or double-booked slots.',
    solution:
      'Engineered a deterministic conversational state machine backed by PostgreSQL transactional locking, signed webhook verification, idempotent message processing, and scheduled 24h/2h reminder workers.',
    architecture: {
      kind: 'workflow',
      label: 'Concurrency-safe WhatsApp scheduling & reminder architecture',
      nodes: [
        {
          title: 'WhatsApp',
          description: 'Meta Cloud / Twilio ingress',
          detail: 'Patients initiate natural booking, reschedule, or cancellation requests from WhatsApp without installing another app.',
        },
        {
          title: 'Signed Webhook',
          description: 'HMAC verification & idempotency',
          detail: 'Validates cryptographic webhook signatures and deduplicates retried delivery payloads before touching state.',
        },
        {
          title: 'State Machine',
          description: 'Deterministic slot & intent flow',
          detail: 'Tracks multi-turn booking state explicitly so missing doctor, date, or slot details are clarified before confirmation.',
        },
        {
          title: 'PostgreSQL Lock',
          description: 'Atomic anti-double-booking guard',
          detail: 'Uses database-level transactional constraints to prevent two concurrent conversations from claiming the same doctor slot.',
        },
        {
          title: 'Reminder Worker',
          description: '24h & 2h pre-visit dispatches',
          detail: 'Background workers dispatch 24-hour and 2-hour reminders safely with idempotent send tracking.',
        },
        {
          title: 'Clinic REST API',
          description: 'Schedules, doctors & patient records',
          detail: 'Exposes clean FastAPI endpoints and Dockerized deployment setup for clinic operations.',
        },
      ],
    },
    keyFeatures: [
      'Deterministic multi-turn conversational booking, rescheduling, and cancellation.',
      'Atomic PostgreSQL slot locking preventing concurrent double-bookings.',
      'Cryptographic webhook signature verification and payload idempotency.',
      'Automated 24-hour and 2-hour appointment reminder workers.',
    ],
    implemented: [
      'FastAPI REST & webhook endpoints with SQLAlchemy 2.0 + PostgreSQL models.',
      'Dockerized runtime and GitHub Actions CI pipeline.',
      '27 pytest tests verifying webhook signatures, idempotency, concurrency protection, and reminder safety.',
    ],
    technicalChallenges: [
      'Preventing race conditions when two patients request the same appointment slot simultaneously.',
      'Handling duplicate webhook retries from Meta/Twilio without sending duplicate confirmations.',
    ],
    decisionsAndTradeoffs: [
      'Kept scheduling rules and state transitions deterministic in Python/SQL rather than delegating booking commits to an LLM.',
    ],
    results: [
      '27 pytest tests passed, including webhook signature, idempotency, and reminder-safety checks.',
      'CI pipeline green and live domain configured at clinicflow.sbs.',
    ],
  },
  {
    id: 'intentlocked',
    slug: 'intentlocked-campaign-creator',
    repoName: 'market_campaign',
    title: 'IntentLocked — Owner-Controlled AI Campaign Builder',
    tagline: 'Human-locked business truth meets multilingual AI creative generation & FFmpeg video',
    shortDescription:
      'Next.js + FastAPI workspace where owners lock approved offers/dates while deterministic audits validate AI copy, posters, and FFmpeg animations.',
    fullDescription:
      'IntentLocked helps café owners turn short text or voice briefs into English, Kannada, and Kanglish campaigns, posters, and animated videos—without allowing AI models to silently alter prices, dates, or eligibility.',
    category: 'Marketing Automation',
    technologies: ['Next.js', 'React', 'FastAPI', 'Python', 'SQLite', 'OpenRouter', 'FFmpeg'],
    status: 'completed',
    featured: true,
    published: true,
    displayOrder: 4,
    proofMetric: '74 backend regressions + 8 browser workflows passed',
    githubUrl: 'https://github.com/monish0705/market_campaign',
    problem:
      'Generative AI tools can quietly hallucinate wrong discounts, altered dates, or invalid eligibility terms inside promotional copy and rendered posters.',
    solution:
      'Separated owner-locked business facts from AI generation. Owners lock facts first; deterministic validators check outputs against approved truth; code renders exact promotional text and bounded background jobs support cancellation and retries.',
    architecture: {
      kind: 'campaign',
      label: 'Human-in-the-loop campaign pipeline with fact lock',
      nodes: [
        {
          title: 'Brief Intake',
          description: 'Text or voice campaign brief',
          detail: 'Captures café brief via text or speech-to-text with editable transcript review.',
        },
        {
          title: 'Fact Lock',
          description: 'Owner freezes offers, dates & rules',
          detail: 'Locks business truth before any creative generation; downstream renders invalidate automatically if locked facts change.',
        },
        {
          title: 'OpenRouter Gen',
          description: 'English, Kannada & Kanglish copy',
          detail: 'Generates platform-specific messaging and poster artwork while keeping promotional text under code control.',
        },
        {
          title: 'Audit Gate',
          description: 'Deterministic fact-match checks',
          detail: 'Verifies generated copy against locked offers, dates, and eligibility constraints before marking assets ready.',
        },
        {
          title: 'FFmpeg Render',
          description: 'PNG posters & MP4 motion reels',
          detail: 'Renders crisp HTML/CSS poster PNGs and 12s/18s/24s animated MP4 assets through bounded background jobs.',
        },
        {
          title: 'Approval Export',
          description: 'Persistent drafts, retries & ZIP export',
          detail: 'Persists campaign drafts in SQLite with explicit cancellation, retries, and approval-gated downloads.',
        },
      ],
    },
    keyFeatures: [
      'Hard Fact Lock separating owner-verified truth from LLM creativity.',
      'Multilingual copy support across English, Kannada, and Kanglish.',
      'Bounded background jobs with SQLite draft persistence, cancellation, and explicit retries.',
      'FFmpeg-powered animated poster video export and static site ZIP packaging.',
    ],
    implemented: [
      'Next.js + React workspace connected to a FastAPI + SQLite orchestration backend.',
      'Deterministic mock inference mode for zero-credential regression and browser E2E testing.',
      '74 backend regression tests + 8 browser workflow tests passing.',
    ],
    results: [
      '74 backend regressions passed.',
      '8 end-to-end browser workflow tests passed (MOCK inference).',
    ],
  },
  {
    id: 'civicpulse',
    slug: 'civicpulse-ai-infrastructure',
    repoName: 'SMVIT-project',
    title: 'CivicPulse AI — Infrastructure Intelligence Platform',
    tagline: 'Evidence-backed road-defect correlation, GeoProof EXIF provenance & 5-factor risk scoring',
    shortDescription:
      'Turns scattered municipal observations into consolidated incidents with SHA-256 photo provenance, duplicate clustering, and human verification.',
    fullDescription:
      'CivicPulse AI is an infrastructure operations platform built for Bengaluru road defects. Instead of acting as a raw complaint inbox, it correlates duplicate citizen reports, validates photo EXIF/location provenance with GeoProof AI, computes explainable 5-factor risk priorities, and tracks field repair sign-off.',
    category: 'Full-stack',
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'React', 'TypeScript', 'Leaflet', 'GeoProof AI'],
    status: 'deployed',
    featured: false,
    published: true,
    displayOrder: 5,
    proofMetric: 'SHA-256 evidence chain + 5-factor risk engine',
    githubUrl: 'https://github.com/monish0705/SMVIT-project',
    liveDemoUrl: 'https://backend-six-ruddy-95.vercel.app',
    problem:
      'Municipal teams drown in duplicate, unverified infrastructure complaints lacking reliable GPS provenance or objective severity ranking.',
    solution:
      'Built an evidence pipeline preserving SHA-256 original images alongside watermarked derivatives, clustering spatial duplicates, and calculating explainable 5-factor risk scores with strict human-in-the-loop repair sign-off.',
    architecture: {
      kind: 'workflow',
      label: 'GeoProof evidence & municipal incident lifecycle',
      nodes: [
        { title: 'Intake', description: 'Citizen photo & location capture' },
        { title: 'GeoProof AI', description: 'EXIF check & SHA-256 provenance' },
        { title: 'Deduplicator', description: 'Spatial clustering into incidents' },
        { title: 'Risk Engine', description: 'Explainable 5-factor priority score' },
        { title: 'Ops Copilot', description: 'Municipal triage & work orders' },
        { title: 'Sign-off', description: 'Human-verified resolution audit' },
      ],
    },
    implemented: [
      'FastAPI backend with SQLAlchemy relational models, JWT/bcrypt auth, and EXIF/SHA-256 storage layers.',
      'React + TypeScript dashboard with Leaflet geospatial map, Evidence Graph viewer, and audit timeline.',
      'Synthetic Bengaluru dataset seeder with 20 realistic incident scenarios.',
    ],
  },
  {
    id: 'haqvani',
    slug: 'haqvani-voice-benefit-assistant',
    repoName: 'haqvani',
    title: 'HaqVani — Multilingual Voice Citizen Benefit Assistant',
    tagline: 'Voice-first WhatsApp assistant matching Indian-language stories to verified scheme rules',
    shortDescription:
      'Converts vernacular voice notes via Sarvam AI into structured citizen facts and evaluates deterministic government-scheme eligibility rules.',
    fullDescription:
      'Built for HackSprint 2026 (PS41 — Applied AI), HaqVani bridges the gap between vernacular-first citizens and complex government welfare portals through voice-driven WhatsApp conversations and deterministic rule evaluation.',
    category: 'AI applications',
    technologies: ['Python', 'WhatsApp', 'Sarvam AI', 'Deterministic Rules', 'Structured Extraction'],
    status: 'completed',
    featured: false,
    published: true,
    displayOrder: 6,
    proofMetric: 'HackSprint 2026 · Vernacular voice → deterministic rules',
    githubUrl: 'https://github.com/monish0705/haqvani',
    problem:
      'Text-heavy government portals make it hard for vernacular-first citizens to know which welfare schemes apply, why they qualify, or which documents are missing.',
    solution:
      'Paired Sarvam AI Indian-language voice understanding with structured fact extraction and a deterministic registry of verified scheme rules to explain eligibility and output an application-ready packet.',
    architecture: {
      kind: 'retrieval',
      label: 'Voice-first vernacular extraction & rule-check pipeline',
      nodes: [
        { title: 'Voice Note', description: 'Indian-language WhatsApp audio' },
        { title: 'Sarvam AI', description: 'Speech understanding & transcription' },
        { title: 'Fact Schema', description: 'Structured citizen attributes' },
        { title: 'Rule Registry', description: 'Deterministic scheme checks' },
        { title: 'Gap Explain', description: 'Why eligible & missing docs' },
        { title: 'Doc Packet', description: 'Application-ready summary' },
      ],
    },
  },
  {
    id: 'streamguard',
    slug: 'streamguard-anomaly-detection',
    repoName: 'ML-stream_guard',
    title: 'StreamGuard — Real-Time Transaction Anomaly Detection',
    tagline: 'Event-driven Kafka → Isolation Forest → FastAPI pipeline with gated retraining',
    shortDescription:
      'Streaming fraud detection architecture with duplicate-event protection, shared training-serving preprocessing, and MLflow-gated model promotion.',
    fullDescription:
      'StreamGuard is an architecture-first streaming ML system processing transaction events via Apache Kafka and scikit-learn Isolation Forest, collecting human reviewer labels, and gating candidate model promotion through MLflow evaluation.',
    category: 'MLOps',
    technologies: ['Python', 'FastAPI', 'Apache Kafka', 'scikit-learn', 'PostgreSQL', 'MLflow', 'Docker', 'Prometheus', 'Grafana'],
    status: 'in development',
    featured: false,
    published: true,
    displayOrder: 7,
    proofMetric: 'Phase 2/17 complete · Architecture & DB schema',
    githubUrl: 'https://github.com/monish0705/ML-stream_guard',
    problem:
      'Overnight batch fraud scoring detects suspicious activity long after funds have moved, while unguarded online retraining risks degrading production accuracy.',
    solution:
      'Designed an end-to-end KRaft Kafka streaming pipeline with unique transaction ID deduplication, Isolation Forest scoring, human reviewer labeling, and evaluation-gated MLflow model promotion.',
    architecture: {
      kind: 'streaming',
      label: 'Intended streaming inference & gated retraining loop (Phase 2/17)',
      nodes: [
        { title: 'Producer', description: 'Unique-ID transaction events' },
        { title: 'Kafka KRaft', description: 'Broker-less ZooKeeper-free stream' },
        { title: 'Preprocessor', description: 'Training-serving feature parity' },
        { title: 'Isolation Forest', description: 'Risk scoring: LOW to CRITICAL' },
        { title: 'Review UI', description: 'Human fraud/legit feedback' },
        { title: 'MLflow Gate', description: 'Evaluated candidate promotion' },
      ],
    },
  },
  {
    id: 'tearlake-lead-gen',
    slug: 'tearlake-lead-intelligence',
    repoName: 'tearlake-lead-gen',
    title: 'Tearlake Lead Intelligence — Clinic Discovery & Scoring',
    tagline: 'Automated clinic prospecting, website analysis, scoring, and tailored outreach',
    shortDescription:
      'FastAPI + Next.js + PostgreSQL platform discovering clinics, scoring digital opportunity gaps, and generating personalized email/WhatsApp outreach.',
    fullDescription:
      'Built under Tearlake to automate B2B clinic prospecting: discovers target clinics, inspects their web presence, scores automation opportunity fit, and generates structured outreach drafts with spreadsheet export.',
    category: 'Full-stack',
    technologies: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'OpenAI', 'Docker'],
    status: 'completed',
    featured: false,
    published: true,
    displayOrder: 8,
    proofMetric: 'Full-stack FastAPI + Next.js + PostgreSQL pipeline',
    githubUrl: 'https://github.com/monish0705/tearlake-lead-gen',
    problem:
      'Manual clinic prospecting requires repetitive searching, website auditing, qualification scoring, and individualized message drafting.',
    solution:
      'Combined automated clinic discovery, website signal analysis, opportunity scoring, and OpenAI-assisted outreach generation backed by FastAPI, PostgreSQL, and Next.js.',
  },
];

export const projects = validateProjects(
  entries.map(entry => ({ ...entry, ...site.projectLinks[entry.id] })),
);
export const publishedProjects = visibleProjects(projects);
export const getProject = (slug: string) => publishedProjects.find(project => project.slug === slug);
