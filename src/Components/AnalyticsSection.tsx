import { useEffect, useState } from 'react';

const NAMESPACE = 'namanportfolio-nine-vercel-app';
const KEY = 'portfolio-visits';

export function AnalyticsSection() {
  const [visits, setVisits] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const countedKey = `counted_${NAMESPACE}_${KEY}`;
    const alreadyCounted = sessionStorage.getItem(countedKey) === '1';

    const endpoint = alreadyCounted
      ? `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}`
      : `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/up`;

    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error('Counter fetch failed');
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const count = typeof data?.count === 'number' ? data.count : Number(data?.value ?? 0);
        if (!alreadyCounted) {
          sessionStorage.setItem(countedKey, '1');
        }
        setVisits(count);
        setError(false);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="analytics" className="analytics-section" aria-label="Portfolio Analytics">
      <div className="analytics-inner">
        <div className="analytics-header">
          <span className="analytics-eyebrow">TRAFFIC & TRACKING</span>
          <h2 className="analytics-title">Live Portfolio Views</h2>
          <p className="analytics-subtitle">
            Detailed visitor graphs are tracked via Vercel Analytics, with a lightweight live visit counter below.
          </p>
        </div>

        <div className="analytics-grid">
          <div className="analytics-card">
            <span className="analytics-label">Total Recorded Visits</span>
            <strong className="analytics-value">
              {loading ? '...' : error || visits === null ? '—' : visits.toLocaleString()}
            </strong>
            <span className="analytics-meta">
              {error ? 'Counter temporarily unreachable' : 'Updates once per browser session'}
            </span>
          </div>

          <div className="analytics-card">
            <span className="analytics-label">Vercel Web Analytics</span>
            <strong className="analytics-value">Active</strong>
            <span className="analytics-meta">View full charts in Vercel Dashboard</span>
          </div>
        </div>
      </div>
    </section>
  );
}