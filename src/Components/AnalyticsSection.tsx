import { useEffect, useState } from 'react';

interface AnalyticsData {
  pageviews: number;
  visitors: number | null;
}

export function AnalyticsSection() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchStats() {
      try {
        const res = await fetch('/api/analytics');
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const json = await res.json();
        if (active) {
          setData({
            pageviews: Number(json.pageviews ?? json.total ?? 0),
            visitors: json.visitors !== undefined && json.visitors !== null ? Number(json.visitors) : null,
          });
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError('Live stats sync in progress');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchStats();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="analytics" className="analytics-section" aria-label="Analytics">
      <div className="analytics-route-pill">/analytics</div>

      <div className="va-top-cards">
        <div className="va-stat-card">
          <span className="va-stat-label">Real Visitors</span>
          <strong className="va-stat-number">
            {loading ? '...' : error || !data || data.visitors === null ? '—' : data.visitors.toLocaleString()}
          </strong>
          <span className="va-stat-delta">Vercel Web Analytics</span>
        </div>

        <div className="va-stat-card">
          <span className="va-stat-label">Total Page Views</span>
          <strong className="va-stat-number">
            {loading ? '...' : error || !data ? '—' : data.pageviews.toLocaleString()}
          </strong>
          <span className="va-stat-delta">Production traffic</span>
        </div>
      </div>

      <div className="va-chart-box">
        <div className="va-chart-toolbar">
          <div className="va-file-tag">
            <span className="va-gear" aria-hidden="true">⚙</span>
            <span>~/analytics.tsx</span>
          </div>
          <span className="analytics-meta">Real-time Telemetry</span>
        </div>

        <div className="analytics-status-msg">
          {loading && <p>Connecting to Vercel telemetry stream...</p>}
          {!loading && error && <p className="muted">{error} (deploy to production to view metrics)</p>}
          {!loading && !error && (
            <p>
              Recording live production traffic via <code>@vercel/analytics</code>.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}