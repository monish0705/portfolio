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
  bio: 'Computer Science Student | AI & Backend Developer — Building software for the real world, one thoughtful product at a time.',
  publicRepos: 18,
  followers: 1,
  following: 1,
  profileUrl: 'https://github.com/monish0705',
  source: 'verified-snapshot',
  fetchedAt: '2026-11-27T00:05:00Z',
  repos: [
    {
      name: 'samay_colossus',
      url: 'https://github.com/monish0705/samay_colossus',
      description: 'SAMAY — Bilingual agricultural sell/hold decision support & tripartite trading platform.',
      language: 'Python',
      stars: 0,
      homepage: 'https://samay-colossus.vercel.app/',
      updatedAt: '2026-11-21T19:49:48Z',
      featuredCaseStudySlug: 'samay-farmer-decision-support',
    },
    {
      name: 'clinic_automation',
      url: 'https://github.com/monish0705/clinic_automation',
      description: 'ClinicFlow — Conversational WhatsApp clinic appointment assistant with FastAPI & PostgreSQL.',
      language: 'Python',
      stars: 2,
      homepage: 'https://clinicflow.sbs',
      updatedAt: '2026-11-08T14:44:22Z',
      featuredCaseStudySlug: 'clinicflow-whatsapp-assistant',
    },
    {
      name: 'SMVIT-project',
      url: 'https://github.com/monish0705/SMVIT-project',
      description: 'CivicPulse AI — Infrastructure failure intelligence platform with GeoProof & PostGIS.',
      language: 'Python',
      stars: 0,
      homepage: 'https://smvit-project.vercel.app/',
      updatedAt: '2026-11-10T16:30:31Z',
      featuredCaseStudySlug: 'civicpulse-ai-infrastructure',
    },
    {
      name: 'Sound_Bridge',
      url: 'https://github.com/monish0705/Sound_Bridge',
      description: 'SonicBridge — Acoustic data communication over sound using BFSK, CRC, FEC, and ACKs.',
      language: 'Python',
      stars: 0,
      homepage: 'https://sonicbridge-acoustic-link.vercel.app/',
      updatedAt: '2026-11-20T00:00:00Z',
      featuredCaseStudySlug: 'sonicbridge-acoustic-link',
    },
    {
      name: 'AI-Document-Intelligence-',
      url: 'https://github.com/monish0705/AI-Document-Intelligence-',
      description: 'Screenwise — Resume-aware technical interview app with Qdrant retrieval & source citations.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-10-24T12:34:31Z',
      featuredCaseStudySlug: 'screenwise-resume-interview-rag',
    },
    {
      name: 'market_campaign',
      url: 'https://github.com/monish0705/market_campaign',
      description: 'IntentLocked — Owner-controlled multilingual AI campaign builder with fact-locking & FFmpeg.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-10-13T17:19:09Z',
      featuredCaseStudySlug: 'intentlocked-campaign-creator',
    },
    {
      name: 'ML-stream_guard',
      url: 'https://github.com/monish0705/ML-stream_guard',
      description: 'StreamGuard — Real-time Kafka → Isolation Forest → FastAPI fraud detection architecture.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-11-02T17:41:37Z',
      featuredCaseStudySlug: 'streamguard-anomaly-detection',
    },
    {
      name: 'haqvani',
      url: 'https://github.com/monish0705/haqvani',
      description: 'HaqVani — Voice-first multilingual citizen benefit WhatsApp assistant.',
      language: 'Python',
      stars: 0,
      homepage: null,
      updatedAt: '2026-10-05T13:41:35Z',
      featuredCaseStudySlug: 'haqvani-voice-benefit-assistant',
    },
  ],
};
