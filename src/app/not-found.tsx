import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main id="main-content" className="case-shell" style={{ minHeight: '65vh', display: 'grid', placeItems: 'center' }}>
      <div className="case-card" style={{ maxWidth: 560, textAlign: 'center', padding: 40 }}>
        <span className="eyebrow" style={{ color: 'var(--lime)' }}>
          404 · ROUTE NOT FOUND
        </span>
        <h1 style={{ fontSize: 42, fontWeight: 800, margin: '14px 0' }}>
          Outside the <em>map.</em>
        </h1>
        <p style={{ marginBottom: 24 }}>
          The requested page or case study does not exist or has moved.
        </p>
        <Link href="/" className="btn-lime">
          <span>Return Home</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}
