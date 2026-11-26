import { site } from './site';
import { type ProjectInput, validateProjects, visibleProjects } from './schema';

const entries: ProjectInput[] = [
  {
    id: 'samay',
    slug: 'samay-farmer-decision-support',
    repoName: 'samay_colossus',
    title: 'SAMAY',
    tagline: 'Better selling decisions for farmers.',
    shortDescription:
      'A bilingual decision-support and marketplace platform for cash-aware sell-or-hold planning, mandi comparisons, and transparent risk scenarios.',
    fullDescription:
      'SAMAY (ಸಮಯ) helps farmers weigh immediate household cash needs against storage costs, crop spoilage limits, and regional mandi net proceeds across APMC mandis, private mandis, and private buyers.',
    category: 'Agri-Tech',
    technologies: ['React', 'TypeScript', 'FastAPI', 'Python', 'Decimal Arithmetic', 'Optimization'],
    status: 'live',
    featured: true,
    published: true,
    displayOrder: 1,
    proofMetric: '202 backend + 45 frontend automated tests',
    githubUrl: 'https://github.com/monish0705/samay_colossus',
    liveDemoUrl: 'https://samay-colossus.vercel.app/',
    problem:
      'Farmers weigh immediate cash needs against storage, spoilage, and transport costs without clear net-proceeds visibility across markets.',
    solution:
      'Constraint-governed engine using Python Decimal arithmetic that enforces cash, storage, and shelf-life limits while comparing mandi net proceeds after fees and freight.',
    architecture: {
      kind: 'optimization',
      label: 'Constraint-governed sell/hold decision & mandi arbitrage pipeline',
      nodes: [
        {
          title: 'Farmer Inputs',
          description: 'Crop, lot size, cash need & shelf-life',
          detail: 'Captures immediate liquidity constraints, storage capacity, and crop perishability windows.',
        },
        {
          title: 'Mandi Quotes',
          description: 'APMC, private mandi & buyer bids',
          detail: 'Normalizes regional market prices, transport distance, and commission structures.',
        },
        {
          title: 'Decimal Engine',
          description: 'Exact financial proceeds math',
          detail: 'Uses Python Decimal arithmetic to avoid floating-point rounding drift in net proceeds calculations.',
        },
        {
          title: 'Constraint Gate',
          description: 'Cash, storage & spoilage limits',
          detail: 'Rejects hold strategies that violate immediate cash needs or crop shelf-life limits.',
        },
        {
          title: 'Risk Rule',
          description: 'Transparent uncertainty scenarios',
          detail: 'Presents clear sell/hold trade-offs with uncertainty left visible instead of opaque scores.',
        },
        {
          title: 'Bilingual UI',
          description: 'Farmer & tripartite trader flows',
          detail: 'React + TypeScript frontend deployed live on Vercel.',
        },
      ],
    },
    keyFeatures: [
      'Cash-aware sell-or-hold decision support with explicit uncertainty scenarios.',
      'Inter-mandi spatial comparison factoring in freight, fees, and storage costs.',
      'Exact Decimal arithmetic across backend financial ledger calculations.',
      'Bilingual farmer mode and tripartite market workflows.',
    ],
    implemented: [
      'FastAPI backend optimization engine and Pydantic validation contracts.',
      'React + TypeScript web interface live at samay-colossus.vercel.app.',
      '202 backend pytest tests + 45 frontend Vitest specs documented in repository.',
    ],
    results: [
      '202 backend automated tests passing.',
      '45 frontend automated tests passing.',
      'Live product deployed at https://samay-colossus.vercel.app/.',
    ],
  },
  {
    id: 'clinicflow',
    slug: 'clinicflow-whatsapp-assistant',
    repoName: 'clinic_automation',
    title: 'ClinicFlow',
    tagline: 'Clinic appointments, made conversational.',
    shortDescription:
      'A WhatsApp assistant for booking, checking, cancelling, and rescheduling appointments, with reminders and quick answers to common questions.',
    fullDescription:
      'ClinicFlow automates outpatient clinic scheduling directly over WhatsApp with deterministic conversational state, concurrency-safe PostgreSQL slot locking, signed webhooks, and automated pre-visit reminders.',
    category: 'Live Product',
    technologies: ['Python', 'FastAPI', 'Twilio', 'Meta WhatsApp', 'PostgreSQL', 'Pytest'],
    status: 'live',
    featured: true,
    published: true,
    displayOrder: 2,
    proofMetric: '27 pytest tests passed · Live at clinicflow.sbs',
    githubUrl: 'https://github.com/monish0705/clinic_automation',
    liveDemoUrl: 'https://clinicflow.sbs',
    problem:
      'Ambiguous patient messages and concurrent booking requests can cause missing appointment details or double-booked doctor slots.',
    solution:
      'Deterministic conversational state machine backed by atomic PostgreSQL booking protection, signed webhook verification, and 24h/2h reminder workers.',
    architecture: {
      kind: 'workflow',
      label: 'Concurrency-safe WhatsApp scheduling & reminder architecture',
      nodes: [
        {
          title: 'WhatsApp',
          description: 'Meta Cloud / Twilio ingress',
          detail: 'Patients book, reschedule, cancel, or ask clinic FAQs in natural conversation.',
        },
        {
          title: 'Signed Webhook',
          description: 'Signature & idempotency guard',
          detail: 'Verifies webhook signatures and deduplicates retried delivery events.',
        },
        {
          title: 'State Machine',
          description: 'Deterministic slot collection',
          detail: 'Clarifies missing doctor, date, or time details explicitly before committing.',
        },
        {
          title: 'PostgreSQL Lock',
          description: 'Atomic anti-double-booking',
          detail: 'Enforces transactional slot uniqueness so concurrent requests cannot double-book.',
        },
        {
          title: 'Reminder Worker',
          description: '24h & 2h scheduled reminders',
          detail: 'Dispatches pre-appointment reminders with idempotent tracking.',
        },
        {
          title: 'Clinic REST API',
          description: 'Schedules & patient records',
          detail: 'FastAPI endpoints powering clinic management at clinicflow.sbs.',
        },
      ],
    },
    keyFeatures: [
      'Conversational WhatsApp booking, checking, rescheduling, and cancellations.',
      'Atomic booking protection preventing concurrent double-bookings.',
      'Signed webhook verification and idempotent request handling.',
      'Automated 24-hour and 2-hour patient reminder workers.',
    ],
    implemented: [
      'FastAPI backend with SQLAlchemy + PostgreSQL persistence.',
      'Twilio and Meta WhatsApp webhook integration.',
      '27 pytest tests passing across webhook signatures, idempotency, and reminder safety.',
    ],
    results: [
      '27 pytest tests passed.',
      'Live product accessible at https://clinicflow.sbs.',
    ],
  },
  {
    id: 'civicpulse',
    slug: 'civicpulse-ai-infrastructure',
    repoName: 'SMVIT-project',
    title: 'CivicPulse AI',
    tagline: 'Turn scattered infrastructure reports into trackable incidents.',
    shortDescription:
      'An operations platform for evidence-aware road defect reports, duplicate suggestions, transparent risk prioritization, and human-reviewed resolution workflows.',
    fullDescription:
      'CivicPulse AI transforms unorganized citizen observations into consolidated, evidence-backed municipal incidents with location provenance, spatial duplicate clustering, explainable risk scoring, and human-verified repair sign-off.',
    category: 'Civic Tech',
    technologies: ['FastAPI', 'React', 'TypeScript', 'PostGIS', 'Docker', 'GeoProof AI'],
    status: 'live',
    featured: true,
    published: true,
    displayOrder: 3,
    proofMetric: 'GeoProof provenance + 5-factor risk engine',
    githubUrl: 'https://github.com/monish0705/SMVIT-project',
    liveDemoUrl: 'https://smvit-project.vercel.app/',
    problem:
      'Municipal teams receive fragmented, duplicate infrastructure reports lacking verified location provenance or objective priority ranking.',
    solution:
      'Evidence-aware backend preserving raw photo hashes and EXIF checks, suggesting spatial duplicates via PostGIS, scoring risk transparently across 5 factors, and keeping human verification in the resolution loop.',
    architecture: {
      kind: 'workflow',
      label: 'Evidence-aware civic incident triage & verification flow',
      nodes: [
        { title: 'Intake', description: 'Citizen defect photo & coordinates' },
        { title: 'GeoProof AI', description: 'EXIF & SHA-256 provenance check' },
        { title: 'PostGIS Cluster', description: 'Duplicate incident suggestions' },
        { title: 'Risk Score', description: 'Transparent 5-factor prioritization' },
        { title: 'Triage UI', description: 'Map, evidence graph & work orders' },
        { title: 'Human Review', description: 'Field verification & sign-off' },
      ],
    },
    implemented: [
      'FastAPI backend with relational models, audit logs, and evidence derivative storage.',
      'React + TypeScript dashboard with interactive map and incident timeline.',
      'Live deployment at smvit-project.vercel.app.',
    ],
    results: [
      'Live product deployed at https://smvit-project.vercel.app/.',
    ],
  },
  {
    id: 'sonicbridge',
    slug: 'sonicbridge-acoustic-link',
    repoName: 'Sound_Bridge',
    title: 'SonicBridge',
    tagline: 'Send data through sound—with no network connection.',
    shortDescription:
      'An acoustic communication system using BFSK, packet framing, CRC checks, error correction, acknowledgements, and adaptive channel control.',
    fullDescription:
      'SonicBridge enables offline device-to-device data transfer purely over audio waves. It implements a layered acoustic protocol stack with Binary Frequency-Shift Keying (BFSK), structured packet framing, CRC integrity checks, forward error correction, packet acknowledgements, and adaptive channel control.',
    category: 'Systems',
    technologies: ['Python', 'DSP', 'FastAPI', 'React', 'BFSK', 'CRC / FEC'],
    status: 'live',
    featured: true,
    published: true,
    displayOrder: 4,
    proofMetric: 'Full acoustic protocol stack · Live web demo',
    githubUrl: 'https://github.com/monish0705/Sound_Bridge',
    liveDemoUrl: 'https://sonicbridge-acoustic-link.vercel.app/',
    problem:
      'Transferring structured data between nearby devices without Wi-Fi, Bluetooth pairing, or cellular connectivity requires reliable modulation and framing over noisy acoustic channels.',
    solution:
      'Built an end-to-end acoustic link using BFSK modulation, preamble/packet framing, CRC error detection, error correction, ARQ acknowledgements, and adaptive channel parameters.',
    architecture: {
      kind: 'systems',
      label: 'Layered acoustic communication & link-control pipeline',
      nodes: [
        {
          title: 'Payload Frame',
          description: 'Header, sequence ID & segmentation',
          detail: 'Segments arbitrary payloads into numbered frames ready for noisy acoustic transmission.',
        },
        {
          title: 'CRC & FEC',
          description: 'Integrity checks & error correction',
          detail: 'Appends cyclic redundancy checks and error-correction coding to detect and recover corrupted bits.',
        },
        {
          title: 'BFSK Modulator',
          description: 'Dual-tone audio encoding',
          detail: 'Maps binary data into distinct acoustic frequencies resilient to ambient room noise.',
        },
        {
          title: 'Acoustic Channel',
          description: 'Speaker-to-microphone link',
          detail: 'Transmits modulated audio waveforms across air without Wi-Fi or internet.',
        },
        {
          title: 'DSP Decoder',
          description: 'Demodulation & adaptive gain/sync',
          detail: 'Tracks timing, adapts to channel quality, and verifies CRC before accepting frames.',
        },
        {
          title: 'ACK Control',
          description: 'Packet acknowledgements & retries',
          detail: 'Confirms clean packet receipt or triggers targeted retransmission.',
        },
      ],
    },
    keyFeatures: [
      'BFSK audio modulation and digital signal processing (DSP) demodulation.',
      'Packet framing with CRC integrity verification and error correction.',
      'Packet acknowledgements and adaptive channel control for reliability.',
      'Interactive web interface deployed live at sonicbridge-acoustic-link.vercel.app.',
    ],
    results: [
      'Live demo deployed at https://sonicbridge-acoustic-link.vercel.app/.',
    ],
  },
  {
    id: 'screenwise',
    slug: 'screenwise-resume-interview-rag',
    repoName: 'AI-Document-Intelligence-',
    title: 'Screenwise',
    tagline: 'Interview practice grounded in your resume.',
    shortDescription:
      'A resume-aware practice app that creates role-specific questions and lets you review answers alongside the source passages behind them.',
    fullDescription:
      'Screenwise builds role-specific technical interviews strictly anchored to a candidate’s uploaded resume. Using page-preserving chunking, vector retrieval in Qdrant, and schema-validated JSON generation, every question exposes its exact source passages.',
    category: 'AI / RAG',
    technologies: ['React', 'Vite', 'FastAPI', 'Qdrant', 'SQLite', 'OpenAI'],
    status: 'completed',
    featured: true,
    published: true,
    displayOrder: 5,
    proofMetric: 'Verified source citations + failure-mode tests',
    githubUrl: 'https://github.com/monish0705/AI-Document-Intelligence-',
    problem:
      'Generic interview prompts lack traceable evidence and often fabricate experience claims absent from the candidate’s resume.',
    solution:
      'Page-preserving 220-word chunks with 45-word overlap, role-filtered top-4 Qdrant retrieval, and schema-validated JSON that rejects any source IDs absent from retrieved context while persisting sessions and retrieval traces.',
    architecture: {
      kind: 'retrieval',
      label: 'Source-grounded retrieval & citation verification pipeline',
      nodes: [
        { title: 'PDF / Text', description: 'Page-preserving resume parsing' },
        { title: '220w Chunker', description: '45-word sliding overlap' },
        { title: 'Qdrant Top-4', description: 'Role-filtered vector search' },
        { title: 'Schema Guard', description: 'Rejects ungrounded source IDs' },
        { title: 'SQLite Trace', description: 'Persists sessions & passages' },
        { title: 'Practice UI', description: 'Questions beside cited evidence' },
      ],
    },
    implemented: [
      'FastAPI backend with Qdrant local vector index and SQLite persistence.',
      'Tests covering session persistence, stale submissions, and provider failures.',
    ],
  },
  {
    id: 'intentlocked',
    slug: 'intentlocked-campaign-creator',
    repoName: 'market_campaign',
    title: 'IntentLocked',
    tagline: 'AI-assisted campaigns, with the owner in control.',
    shortDescription:
      'A café campaign workflow for reviewing business details, generating multilingual content, and preparing creative assets around approved information.',
    fullDescription:
      'IntentLocked keeps business owners in charge of offers, dates, and eligibility while AI assists with multilingual creative copy, rendered posters, and animated FFmpeg assets validated against locked facts.',
    category: 'Creative AI',
    technologies: ['Next.js', 'React', 'FastAPI', 'Python', 'SQLite', 'OpenRouter', 'FFmpeg'],
    status: 'completed',
    featured: true,
    published: true,
    displayOrder: 6,
    proofMetric: '74 backend regressions + 8 browser workflows passed',
    githubUrl: 'https://github.com/monish0705/market_campaign',
    problem:
      'AI-generated promotions can quietly alter offers, prices, dates, or eligibility terms.',
    solution:
      'Owners lock approved business facts first; deterministic checks and approval gates validate generated copy and rendered assets, backed by persistent drafts, bounded jobs, cancellation, and explicit retries.',
    architecture: {
      kind: 'campaign',
      label: 'Owner-locked campaign generation & approval pipeline',
      nodes: [
        { title: 'Brief Intake', description: 'Text or voice campaign brief' },
        { title: 'Fact Lock', description: 'Owner locks offers & eligibility' },
        { title: 'OpenRouter', description: 'Multilingual draft copy' },
        { title: 'Audit Gate', description: 'Checks output vs locked facts' },
        { title: 'FFmpeg', description: 'Poster & animated MP4 renders' },
        { title: 'Export Gate', description: 'Approval-gated asset downloads' },
      ],
    },
    results: [
      '74 backend regression tests passed.',
      '8 browser workflow tests passed (MOCK inference).',
    ],
  },
  {
    id: 'haqvani',
    slug: 'haqvani-voice-benefit-assistant',
    repoName: 'haqvani',
    title: 'HaqVani',
    tagline: 'Speak your situation. Discover eligible government benefits.',
    shortDescription:
      'Voice-first multilingual WhatsApp assistant turning Indian-language stories into structured facts checked against verified scheme rules.',
    fullDescription:
      'Built for HackSprint 2026, HaqVani connects vernacular speech understanding with a deterministic eligibility rule registry so citizens understand why they qualify and which documents are needed.',
    category: 'AI / RAG',
    technologies: ['Python', 'WhatsApp', 'Sarvam AI', 'Deterministic Rules'],
    status: 'completed',
    featured: false,
    published: true,
    displayOrder: 7,
    proofMetric: 'HackSprint 2026 · Deterministic rule evaluation',
    githubUrl: 'https://github.com/monish0705/haqvani',
    problem:
      'Vernacular-first citizens struggle to parse text-heavy welfare portals and eligibility conditions.',
    solution:
      'Extracts structured citizen facts from spoken Indian-language messages via Sarvam AI and evaluates a deterministic scheme registry.',
  },
  {
    id: 'streamguard',
    slug: 'streamguard-anomaly-detection',
    repoName: 'ML-stream_guard',
    title: 'StreamGuard',
    tagline: 'Real-time transaction anomaly detection with gated retraining.',
    shortDescription:
      'Architecture-first fraud detection pipeline: Kafka → Isolation Forest → FastAPI → human review dashboard with MLflow-gated promotion.',
    fullDescription:
      'StreamGuard pairs streaming Kafka ingestion with unsupervised Isolation Forest scoring, human reviewer labeling, and evaluation-gated candidate model promotion via MLflow. Currently at Phase 2 of 17 (architecture and schema).',
    category: 'MLOps',
    technologies: ['Python', 'FastAPI', 'Apache Kafka', 'scikit-learn', 'PostgreSQL', 'MLflow', 'Docker'],
    status: 'in development',
    featured: false,
    published: true,
    displayOrder: 8,
    proofMetric: 'Phase 2/17 complete · Architecture & schema',
    githubUrl: 'https://github.com/monish0705/ML-stream_guard',
    problem:
      'Batch fraud detection surfaces anomalies too late, while unguarded retraining risks degrading live inference quality.',
    solution:
      'Event-driven Kafka KRaft design with duplicate-event protection, shared training-serving preprocessing, and evaluation-gated MLflow promotion.',
  },
];

export const projects = validateProjects(
  entries.map(entry => ({ ...entry, ...site.projectLinks[entry.id] })),
);
export const publishedProjects = visibleProjects(projects);
export const getProject = (slug: string) => publishedProjects.find(project => project.slug === slug);
