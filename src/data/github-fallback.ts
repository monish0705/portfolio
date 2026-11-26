export interface GitHubRepoSummary {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  homepage: string | null;
  updatedAt: string;
  featuredCaseStudySlug?: string;
}

export interface GitHubProfileSnapshot {
  login: string;
  name: string;
  bio: string;
  publicRepos: number;
  followers: number;
  following: number;
  profileUrl: string;
  source: 'live-github-api' | 'verified-snapshot';
  fetchedAt: string;
  repos: GitHubRepoSummary[];
}

export const githubFallbackSnapshot: GitHubProfileSnapshot = {
  login: 'monish0705',
  name: 'Monish MR',
  bio: 'Computer Science Student | AI & Backend Developer — Building AI-powered applications with Python, FastAPI, LLMs, RAG & AI Agents',
  publicRepos: 18,
  followers: 1,
  following: 1,
  profileUrl: 'https://github.com/monish0705',
  source: 'verified-snapshot',
  fetchedAt: '2026-11-26T18:25:00Z',
  repos: [
    {
      name: 'samay_colossus',
      url: 'https://github.com/monish0705/samay_colossus',
      description: 'Cash-aware farmer sell/hold decision support & tripartite mandi trading network (202 backend + 45 frontend tests).',
      language: 'Python',
      stars: 0,
      homepage: 'https://samay-colossus.vercel.app',
      updatedAt: '2026-11-21T19:49:48Z',
      featuredCaseStudySlug: 'samay-farmer-decision-support',
    },
    {
      name: 'SMVIT-project',
      url: 'https://github.com/monish0705/SMVIT-project',
      description: 'CivicPulse AI — Infrastructure Failure Intelligence Platform with GeoProof AI and 5-factor risk scoring.',
      language: 'Python',
      stars: 0,
      homepage: 'https://backend-six-ruddy-95.vercel.app',
      updatedAt: '2026-11-10T16:30:31Z',
      featuredCaseStudySlug: 'civicpulse-ai-infrastructure',
    },
    {
      name: 'clinic_automation',
      url: 'https://github.com/monish0705/clinic_automation',
      description: 'AI-powered backend for clinic automation with WhatsApp appointment booking, atomic locks, reminders, and FastAPI/PostgreSQL.',
      language: 'Python',
      stars: 2,
      homepage: 'https://clinicflow.sbs',
      updatedAt: '2026-11-08T14:44:22Z',
      featuredCaseStudySlug: 'clinic-whatsapp-automation',
    },
    {
      name: 'ML-stream_guard',
      url: 'https://github.com/monish0705/ML-stream_guard',
      description: 'Real-time transaction anomaly & fraud detection: Kafka → ML inference → FastAPI → live dashboard with gated retraining.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-11-02T17:41:37Z',
      featuredCaseStudySlug: 'streamguard-anomaly-detection',
    },
    {
      name: 'AI-Document-Intelligence-',
      url: 'https://github.com/monish0705/AI-Document-Intelligence-',
      description: 'Screenwise — Resume-aware technical interview app with Qdrant retrieval, citation verification, and SQLite traces.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-10-24T12:34:31Z',
      featuredCaseStudySlug: 'screenwise-resume-interview-rag',
    },
    {
      name: 'market_campaign',
      url: 'https://github.com/monish0705/market_campaign',
      description: 'IntentLocked — Owner-controlled multilingual AI campaign builder with fact-locking, FFmpeg animation, and approval gates.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-10-13T17:19:09Z',
      featuredCaseStudySlug: 'intentlocked-campaign-creator',
    },
    {
      name: 'haqvani',
      url: 'https://github.com/monish0705/haqvani',
      description: 'Voice-first multilingual WhatsApp assistant matching Indian-language citizen stories to verified government benefit rules.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-10-05T13:41:35Z',
      featuredCaseStudySlug: 'haqvani-voice-benefit-assistant',
    },
    {
      name: 'tearlake-lead-gen',
      url: 'https://github.com/monish0705/tearlake-lead-gen',
      description: 'AI-powered lead generation platform discovering clinics, scoring opportunities, and generating tailored outreach.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-07-29T19:37:32Z',
      featuredCaseStudySlug: 'tearlake-lead-intelligence',
    },
  ],
};
