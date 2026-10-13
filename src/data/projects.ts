import { site } from './site';
import { type ProjectInput, validateProjects, visibleProjects } from './schema';

// All six projects came from the supplied brief. Clinic and donation source were
// inspected on 2026-10-13. The owner explicitly requested both remain PRIVATE.
// An empty technologies array means the actual stack has not been confirmed.
const entries: ProjectInput[] = [
  {
    id: 'clinic', slug: 'clinic-whatsapp-automation', title: 'AI-Powered WhatsApp Automation for Clinics',
    shortDescription: 'Connecting clinic appointment workflows through WhatsApp.',
    fullDescription: 'A practical automation system designed to support clinic appointment workflows through WhatsApp, in the context of Tearlake Auto.',
    category: 'Automation', technologies: ['Python', 'FastAPI', 'OpenAI', 'Twilio', 'Google Sheets', 'gspread', 'APScheduler'], status: 'in development', featured: true, published: false, displayOrder: 1,
    githubUrl: 'https://github.com/monish0705/clinic_automation',
    problem: 'Clinic appointment workflows involve booking, rescheduling, cancellations, reminders, doctor availability, and patient questions.',
    solution: 'The public source connects a FastAPI webhook, Twilio WhatsApp messaging, structured intent extraction, scheduling rules, and Google Sheets storage. Code inspection establishes the structure; live integrations have not been exercised for this portfolio.',
    architecture: {
      kind: 'workflow', label: 'Source-based architecture · external integrations not tested here', nodes: [
        { title: 'Patient', description: 'Starts an appointment conversation' },
        { title: 'Twilio', description: 'Forwards WhatsApp messages' },
        { title: 'FastAPI', description: 'Receives webhook form fields' },
        { title: 'Intent & logic', description: 'OpenAI extraction; booking handler' },
        { title: 'Google Sheets', description: 'Doctors, patients, appointments' },
        { title: 'Twilio reply', description: 'Responses and scheduled reminders' },
      ]
    },
    keyFeatures: ['Booking conversations that ask for doctor, date, time, and patient name.', 'Handlers for rescheduling, cancellation, availability checks, and FAQs.', 'An hourly scheduler checks tomorrow’s appointments for reminders.'],
    implemented: ['FastAPI health and webhook endpoints exist in main.py.', 'intent_engine.py extracts structured intent and falls back on parsing or API errors.', 'booking_handler.py routes intents and keeps multi-step conversation state in memory.', 'sheets_db.py stores patients, doctors, and appointment records using gspread.'],
    technicalChallenges: ['Conversation state is held in memory and is lost on process restart.', 'Availability checks and spreadsheet writes do not provide a transactional booking guarantee.'],
    decisionsAndTradeoffs: ['The source uses Google Sheets rather than the PostgreSQL named in the repository description. This case study follows the implementation.', 'Intent extraction is separated from scheduling logic: the language model interprets a request, while Python code handles the workflow.'],
    futureImprovements: ['Persist conversation state across restarts.', 'Add transactional booking protection, webhook authentication, and delivery retry handling before production use.', 'Test real messaging integrations and reminder behavior under failure conditions.'],
    caseStudySections: [
      { heading: 'Entrepreneurial context', body: 'Tearlake Auto is Monish’s automation venture focused on practical business automation solutions.' },
      { heading: 'Conversation and booking flow', body: 'A WhatsApp message reaches the FastAPI webhook through Twilio. The intent extractor returns structured fields. The booking handler collects missing details, checks the doctor and date, consults available slots, and asks for a patient name before continuing. Session state keeps the interaction together between messages.' },
      { heading: 'Verification boundary', body: 'These details were checked against the public README and main.py, intent_engine.py, booking_handler.py, and sheets_db.py on 13 October 2026. This is source inspection, not an end-to-end deployment test. No usage, revenue, or customer results are claimed.' },
    ],
  },
  {
    id: 'rag', slug: 'ai-document-chat', title: 'AI Document Chat with RAG',
    shortDescription: 'Query documents through retrieval-augmented generation and vector search.',
    fullDescription: 'An application for querying documents using retrieval-augmented generation and vector search.',
    category: 'AI applications', technologies: [], status: 'concept', featured: true, published: false, displayOrder: 2,
    architecture: {
      kind: 'retrieval', label: 'Conceptual RAG pipeline · not an implementation claim', nodes: [
        { title: 'Ingest', description: 'Accept source documents' }, { title: 'Extract', description: 'Read document text' },
        { title: 'Chunk', description: 'Split into useful passages' }, { title: 'Embed', description: 'Represent passages as vectors' },
        { title: 'Retrieve', description: 'Find context for a question' }, { title: 'Generate', description: 'Answer using retrieved context' },
      ]
    },
  },
  {
    id: 'agents', slug: 'multi-agent-research-assistant', title: 'Multi-Agent Research Assistant',
    shortDescription: 'Coordinated agents for research and information gathering.',
    fullDescription: 'A research-oriented application built around agents and coordinated information-gathering workflows. The actual orchestration is to be documented before publication.',
    category: 'AI applications', technologies: [], status: 'concept', featured: false, published: false, displayOrder: 3,
  },
  {
    id: 'laptops', slug: 'laptop-recommendation-analysis', title: 'AI Laptop Recommendation and Price Analysis Platform',
    shortDescription: 'Product information, filtering, analysis, and recommendation logic in one interface.',
    fullDescription: 'A user-facing platform combining product information, filtering, analysis, and recommendation logic.',
    category: 'Full-stack', technologies: [], status: 'concept', featured: false, published: false, displayOrder: 4,
  },
  {
    id: 'donation', slug: 'donation-management', title: 'Blood and Organ Donation Management System',
    shortDescription: 'Relational data management for donation coordination workflows.',
    fullDescription: 'A database-oriented project demonstrating relational data management and coordination workflows.',
    category: 'Data systems', technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'], status: 'in development', featured: false, published: false, displayOrder: 5,
    githubUrl: 'https://github.com/monish0705/donation_system',
    problem: 'Donation coordination requires related records for people, facilities, inventory, pledges, and requests.',
    solution: 'The source connects a Flask REST API and SQLite data model to a vanilla HTML, CSS, and JavaScript frontend.',
    implemented: ['API routes for registration, inventory, requests, matching, and facilities.', 'Relational tables for users, facilities, blood inventory, organ pledges, and requests.'],
    decisionsAndTradeoffs: ['SQLite keeps the local educational setup small and easy to run.', 'Sample records demonstrate relationships; they are not evidence of real donation activity.'],
    caseStudySections: [{ heading: 'Verification boundary', body: 'The README and backend/app.py were inspected on 13 October 2026. The application was not run as part of this portfolio build; clinical use or validated medical matching is not claimed.' }],
  },
  {
    id: 'daycraft', slug: 'daycraft', title: 'DayCraft Activity Tracking Application',
    shortDescription: 'A concept for tracking and organizing daily activities.',
    fullDescription: 'An application concept for tracking and organizing daily activities, with an emphasis on user experience, interaction design, and product thinking.',
    category: 'Experiments', technologies: [], status: 'concept', featured: false, published: false, displayOrder: 6,
  },
  {
    id: 'intentlocked', slug: 'intentlocked-campaign-creator', title: 'IntentLocked — AI Campaign Creator for Cafés',
    shortDescription: 'AI-powered multilingual campaign creation with human-in-the-loop approval.',
    fullDescription: 'IntentLocked helps café owners transform a short written or spoken campaign brief into marketing content. AI generates creative copy and visual assets, but the owner controls the facts and approves the final output. The system uses structured information, validation, review, and explicit approval steps to reduce the risk of incorrect promotional claims.',
    category: 'Marketing Automation',
    technologies: ['Next.js', 'React', 'Python 3.11', 'FastAPI', 'SQLite', 'OpenRouter', 'FFmpeg', 'HTML/CSS Rendering'],
    status: 'in development', featured: true, published: true, displayOrder: 2,
    githubUrl: 'https://github.com/monish0705/market_campaign',
    problem: 'Marketing content for small cafés requires creative copy, translated wording, and poster designs — but AI-generated output risks incorrect promotional claims, wrong prices, or hallucinated offers. Café owners need control over business facts while benefiting from AI-generated creativity.',
    solution: 'IntentLocked separates owner-approved facts from AI-generated creativity. Campaign details — products, discounts, dates, eligibility, and multilingual wording — are locked before generation begins. The application renders promotional text using controlled code rather than relying on image models, and requires explicit approval of exact current assets before export.',
    architecture: {
      kind: 'campaign',
      label: 'Campaign workflow · human-in-the-loop AI generation',
      nodes: [
        { title: 'Brief intake', description: 'Text or voice campaign brief', detail: 'The owner enters campaign information by typing or using speech. Speech transcription can be corrected before proceeding to fact extraction.' },
        { title: 'Fact extraction', description: 'Structured detail collection', detail: 'Required details are collected — café identity, products, discount, dates, eligibility, and language-specific wording. Missing information is clarified through structured prompts.' },
        { title: 'Fact Lock', description: 'Owner verifies and locks facts', detail: 'The owner confirms campaign business facts before creative generation begins. This is the critical human-in-the-loop gate that prevents incorrect promotional claims.' },
        { title: 'Generate', description: 'AI creates copy and visuals', detail: 'Multilingual campaign copy (English, Kannada, Kanglish) is generated for Instagram, Facebook, and WhatsApp. Visual assets use AI-generated artwork with application-rendered text.' },
        { title: 'Validate', description: 'Guardian and customer audit', detail: 'Content is checked against approved facts. A simulated customer perspective reviews what someone might understand from the final campaign output.' },
        { title: 'Approve & export', description: 'Owner approves exact output', detail: 'The owner approves specific current assets. Changing a fact, font, or layout invalidates associated renders, audits, and approvals. Only approved assets can be downloaded.' },
      ],
    },
    keyFeatures: [
      'Voice and text brief intake with speech-to-text correction.',
      'Fact Lock requiring owner verification of all campaign details before generation.',
      'Multilingual campaign copy in English, Kannada, and Kanglish for Instagram, Facebook, and WhatsApp.',
      'Poster creation with AI-generated artwork and application-rendered promotional text.',
      'Campaign comparison using rules and simulated-persona judgments.',
      'Guardian and customer audit checking content against approved facts.',
      'Animated poster generation (12, 18, or 24 seconds) using FFmpeg.',
      'Reviewable café website draft generation with static ZIP export.',
      'Content calendar recording campaign plans and intended posting times.',
      'Saved workflow state supporting reopened work, job cancellation, and explicit retries.',
    ],
    implemented: [
      'Next.js + React frontend with campaign workspace, fact review, calendar, and approval controls.',
      'FastAPI backend with workflow orchestration, validation, jobs, and approval gates.',
      'SQLite persistence for campaign facts, revisions, jobs, and approval state.',
      'Chrome-based asset renderer producing approved text as PNG output.',
      'FFmpeg-based poster animation producing MP4 output.',
      'Structured role outputs and validated data contracts.',
      'OpenRouter-configured text, image, and website-planning model integrations.',
    ],
    technicalChallenges: [
      'Separating owner-approved business facts from AI-generated creative content to prevent incorrect claims.',
      'Rendering exact promotional text through application code rather than trusting image model text rendering.',
      'Invalidating downstream renders, audits, and approvals when upstream facts or layout change.',
      'Supporting recoverable workflows with saved state, bounded jobs, cancellation, and server-sent-event replay.',
    ],
    decisionsAndTradeoffs: [
      'Controlled rendering over model-generated text: promotional text is added by application code for accuracy, not left to the image model.',
      'Explicit approval gates over automatic acceptance: the owner must approve exact current content.',
      'Default mock inference allows development and testing without live AI credentials.',
      'Single-owner local workflow rather than multi-user SaaS deployment.',
    ],
    results: [
      '74 passing backend regression tests with mock inference.',
      '8 browser workflow tests covering local poster and video rendering.',
      'Successful build, lint, and secret-scan checks for tested version.',
    ],
    futureImprovements: [
      'Verify live image-generation with paid provider credentials.',
      'End-to-end verification of native Kannada and voice review workflows.',
      'Multi-user support and authentication system.',
      'Direct social media posting API integrations.',
    ],
    caseStudySections: [
      { heading: 'The human-in-the-loop distinction', body: 'The important engineering distinction is that IntentLocked does not simply ask a model to generate an advertisement and trust whatever it returns. It uses structured information, validation, review, and explicit approval steps. The owner-approved campaign information is treated separately from creative suggestions, and outputs pass through checks and review gates before export.' },
      { heading: 'Practical scope', body: 'The documented application is a local, single-owner workflow, not a finished public multi-user service. Saving social links does not automatically publish campaigns — posting is manual. The calendar tracks planned activity, not automatic scheduling. Preference scores are simulated judgments, not real customer research. Live image generation has not been verified with paid credentials. These boundaries are preserved for credibility.' },
      { heading: 'Test evidence', body: 'The repository records 74 passing backend regression tests and 8 browser workflow tests using mock inference. Build, lint, and secret-scan checks pass for the tested version. These are useful engineering details but should not be presented as proof of commercial deployment.' },
    ],
  },
  {
    id: 'streamguard', slug: 'streamguard-anomaly-detection', title: 'StreamGuard — Real-Time Transaction Anomaly Detection',
    shortDescription: 'Event-driven fraud detection with streaming ML inference and human feedback.',
    fullDescription: 'StreamGuard is an event-driven fraud-detection system designed to process transaction events through a streaming pipeline with feature processing, anomaly scoring, risk classification, human review, and carefully gated model retraining. It combines streaming data infrastructure, machine learning, a review dashboard, and a feedback-driven model-improvement process in a single architecture.',
    category: 'MLOps',
    technologies: ['Python 3.11', 'FastAPI', 'Apache Kafka', 'scikit-learn', 'PostgreSQL', 'MLflow', 'React', 'TypeScript', 'Docker', 'Prometheus', 'Grafana'],
    status: 'in development', featured: true, published: true, displayOrder: 3,
    githubUrl: 'https://github.com/monish0705/ML-stream_guard',
    problem: 'Traditional batch-based transaction analysis identifies suspicious transactions too late. A streaming approach allows each incoming transaction to move through continuous event processing, feature transformation, anomaly scoring, and risk classification in near real-time.',
    solution: 'StreamGuard is designed around continuous event processing with Apache Kafka, an Isolation Forest anomaly detection model, a decision engine mapping scores to risk levels, human feedback collection, and gated model retraining. A candidate model must meet evaluation criteria before replacing the production model.',
    architecture: {
      kind: 'streaming',
      label: 'Intended streaming architecture · major components pending implementation',
      nodes: [
        { title: 'Event producer', description: 'JSON transaction events', detail: 'Transaction events in JSON format are produced for the streaming pipeline. Each event carries a unique identifier for duplicate-event protection.' },
        { title: 'Kafka', description: 'Event buffering and distribution', detail: 'Apache Kafka in KRaft mode (no ZooKeeper) buffers and distributes events through a transactions topic, decoupling producers from consumers.' },
        { title: 'Consumer', description: 'Validation and feature processing', detail: 'The stream consumer validates incoming messages, handles malformed or duplicate events, and transforms transactions into the model\'s expected features using the same preprocessing pipeline as training.' },
        { title: 'Isolation Forest', description: 'Anomaly scoring and risk levels', detail: 'An unsupervised Isolation Forest model provides anomaly detection. A decision engine maps scores into normalized risk scores and categories: LOW, MEDIUM, HIGH, and CRITICAL.' },
        { title: 'Review dashboard', description: 'Human feedback and labeling', detail: 'A React dashboard presents summary indicators, trend charts, transaction tables, and details. Reviewers label predictions as FRAUD, LEGITIMATE, or UNKNOWN.' },
        { title: 'Gated retraining', description: 'Candidate model evaluation', detail: 'A candidate model is trained from historical data and labeled feedback. It is promoted to production only when evaluation criteria are met, tracked through MLflow.' },
      ],
    },
    keyFeatures: [
      'Continuous event processing through Apache Kafka streaming pipeline.',
      'Unsupervised anomaly detection using scikit-learn Isolation Forest.',
      'Decision engine mapping anomaly scores to normalized risk scores and four risk categories.',
      'Duplicate-event protection using unique transaction identifiers and database constraints.',
      'Training-serving consistency reusing the same preprocessing pipeline.',
      'Model version traceability linking predictions to the model that produced them.',
      'Human feedback loop allowing reviewers to label predictions.',
      'Gated model retraining requiring evaluation criteria before promotion.',
      'Drift monitoring comparing feature distributions using PSI or Kolmogorov–Smirnov tests.',
      'Observability with Prometheus and Grafana for operational monitoring.',
    ],
    implemented: [
      'Architecture documentation and repository scaffold.',
      'Database schema design and configuration (Phase 2 complete).',
      'Technology stack selection and dependency configuration.',
    ],
    technicalChallenges: [
      'Ensuring training-serving consistency by reusing the fitted preprocessing pipeline at inference time.',
      'Handling malformed messages, unavailable databases, duplicate events, and missing model artifacts gracefully.',
      'Designing gated retraining so human feedback improves the model without automatic, unvalidated promotion.',
      'Comparing recent feature distributions against reference distributions for drift detection.',
    ],
    decisionsAndTradeoffs: [
      'Kafka KRaft mode avoids ZooKeeper complexity for the initial single-node design.',
      'A separate feature store and Kubernetes are deliberately excluded from the initial scope.',
      'Isolation Forest provides unsupervised anomaly detection without requiring labeled training data upfront.',
      'PostgreSQL stores transactions, predictions, feedback, and model versions in a single relational store.',
    ],
    futureImprovements: [
      'Complete dataset generation and model training pipeline.',
      'Implement Kafka ingestion and real-time inference pipeline.',
      'Build the React dashboard with transaction review interface.',
      'Implement the human-feedback retraining loop with MLflow integration.',
      'Add drift detection and monitoring with Prometheus and Grafana.',
      'Docker Compose integration for complete local deployment.',
    ],
    caseStudySections: [
      { heading: 'Architecture-first approach', body: 'StreamGuard follows an architecture-first methodology. The complete system design — event flow, data models, component responsibilities, and failure handling — was documented before implementation began. This approach ensures that engineering decisions around duplicate protection, training-serving consistency, and gated retraining are made deliberately rather than discovered during implementation.' },
      { heading: 'Current development status', body: 'The repository documents Phase 2 of a planned 17-phase build as complete: architecture, repository scaffold, database schema, and configuration. Major components including the streaming pipeline, trained model, dashboard, retraining loop, and monitoring are planned but not yet implemented. The portfolio describes the intended architecture honestly, not a claim that the entire system already runs.' },
      { heading: 'Engineering decisions', body: 'Key architectural decisions include event-driven design decoupling producers from consumers, duplicate-event protection through unique identifiers, training-serving consistency through shared preprocessing, model version traceability in predictions, guarded retraining requiring evaluation before promotion, and explicit failure handling for malformed messages and unavailable services.' },
    ],
  },
];

export const projects = validateProjects(entries.map(entry => ({ ...entry, ...site.projectLinks[entry.id] })));
export const publishedProjects = visibleProjects(projects);
export const getProject = (slug: string) => publishedProjects.find(project => project.slug === slug);

