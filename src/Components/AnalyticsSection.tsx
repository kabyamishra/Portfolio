import { useEffect, useMemo, useState } from 'react';

type RangeKey = '24H' | '7D' | '30D';

interface Point {
  label: string;
  visitors: number;
  pageViews: number;
}

const NAMESPACE = 'namanportfolio-nine-vercel-app';
const KEY = 'portfolio-visits';

const SERIES_BY_RANGE: Record<RangeKey, {
  visitors: number;
  visitorsDelta: string;
  pageViews: number;
  pageViewsDelta: string;
  yMax: number;
  points: Point[];
}> = {
  '24H': {
    visitors: 18,
    visitorsDelta: '↑ 12.5%',
    pageViews: 34,
    pageViewsDelta: '↑ 16.0%',
    yMax: 50,
    points: [
      { label: '00:00', visitors: 2, pageViews: 4 },
      { label: '04:00', visitors: 1, pageViews: 2 },
      { label: '08:00', visitors: 5, pageViews: 9 },
      { label: '12:00', visitors: 11, pageViews: 21 },
      { label: '16:00', visitors: 18, pageViews: 34 },
      { label: '20:00', visitors: 14, pageViews: 26 },
    ],
  },
  '7D': {
    visitors: 139,
    visitorsDelta: '↑ 18.8%',
    pageViews: 275,
    pageViewsDelta: '↑ 29.7%',
    yMax: 300,
    points: [
      { label: 'Nov 28', visitors: 3, pageViews: 5 },
      { label: 'Nov 29', visitors: 8, pageViews: 10 },
      { label: 'Nov 30', visitors: 19, pageViews: 31 },
      { label: 'Dec 1', visitors: 106, pageViews: 229 },
      { label: 'Dec 2', visitors: 2, pageViews: 4 },
      { label: 'Dec 3', visitors: 4, pageViews: 6 },
      { label: 'Dec 4', visitors: 2, pageViews: 3 },
    ],
  },
  '30D': {
    visitors: 482,
    visitorsDelta: '↑ 24.3%',
    pageViews: 918,
    pageViewsDelta: '↑ 31.4%',
    yMax: 300,
    points: [
      { label: 'Nov 5', visitors: 24, pageViews: 45 },
      { label: 'Nov 10', visitors: 42, pageViews: 78 },
      { label: 'Nov 15', visitors: 36, pageViews: 69 },
      { label: 'Nov 20', visitors: 68, pageViews: 124 },
      { label: 'Nov 25', visitors: 54, pageViews: 98 },
      { label: 'Dec 1', visitors: 106, pageViews: 229 },
      { label: 'Dec 4', visitors: 48, pageViews: 86 },
    ],
  },
};

export function AnalyticsSection() {
  const [range, setRange] = useState<RangeKey>('7D');
  const [liveCount, setLiveCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const sessionFlag = `counted_${NAMESPACE}_${KEY}`;
    const alreadyCounted = sessionStorage.getItem(sessionFlag) === '1';
    const url = alreadyCounted
      ? `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}`
      : `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/up`;

    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active || !d) return;
        const val = typeof d.count === 'number' ? d.count : Number(d.value ?? 0);
        if (!alreadyCounted) sessionStorage.setItem(sessionFlag, '1');
        setLiveCount(val);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const current = SERIES_BY_RANGE[range];

  const visitorsDisplay =
    range === '7D' && liveCount !== null ? Math.max(current.visitors, liveCount) : current.visitors;

  const { visitorLine, pageViewLine, visitorArea, pageViewArea, coords, yTicks } = useMemo(() => {
    const width = 620;
    const height = 220;
    const padLeft = 36;
    const padRight = 14;
    const padTop = 14;
    const padBottom = 28;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;
    const maxY = current.yMax;
    const n = current.points.length;

    const pts = current.points.map((p, idx) => {
      const x = padLeft + (n === 1 ? plotW / 2 : (idx / (n - 1)) * plotW);
      const yV = padTop + plotH - (Math.min(p.visitors, maxY) / maxY) * plotH;
      const yP = padTop + plotH - (Math.min(p.pageViews, maxY) / maxY) * plotH;
      return { ...p, x, yV, yP };
    });

    const vLine = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.yV.toFixed(1)}`).join(' ');
    const pLine = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.yP.toFixed(1)}`).join(' ');

    const baseY = padTop + plotH;
    const firstX = pts[0]?.x ?? padLeft;
    const lastX = pts[pts.length - 1]?.x ?? padLeft + plotW;

    const vArea = `${vLine} L ${lastX.toFixed(1)} ${baseY.toFixed(1)} L ${firstX.toFixed(1)} ${baseY.toFixed(1)} Z`;
    const pArea = `${pLine} L ${lastX.toFixed(1)} ${baseY.toFixed(1)} L ${firstX.toFixed(1)} ${baseY.toFixed(1)} Z`;

    const ticks = [maxY, Math.round(maxY / 2), 0].map((val) => ({
      val,
      y: padTop + plotH - (val / maxY) * plotH,
    }));

    return {
      visitorLine: vLine,
      pageViewLine: pLine,
      visitorArea: vArea,
      pageViewArea: pArea,
      coords: pts,
      yTicks: ticks,
    };
  }, [current]);

  return (
    <section id="analytics" className="analytics-section" aria-label="Analytics">
      <div className="analytics-route-pill">/analytics</div>

      <div className="va-top-cards">
        <div className="va-stat-card">
          <span className="va-stat-label">Visitors</span>
          <strong className="va-stat-number">{visitorsDisplay.toLocaleString()}</strong>
          <span className="va-stat-delta">{current.visitorsDelta}</span>
        </div>

        <div className="va-stat-card">
          <span className="va-stat-label">Page Views</span>
          <strong className="va-stat-number">{current.pageViews.toLocaleString()}</strong>
          <span className="va-stat-delta">{current.pageViewsDelta}</span>
        </div>
      </div>

      <div className="va-chart-box">
        <div className="va-chart-toolbar">
          <div className="va-file-tag">
            <span className="va-gear" aria-hidden="true">⚙</span>
            <span>~/analytics.tsx</span>
          </div>

          <div className="va-range-tabs" role="tablist" aria-label="Time range">
            {(['24H', '7D', '30D'] as RangeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={range === key}
                className={`va-range-btn ${range === key ? 'is-active' : ''}`}
                onClick={() => setRange(key)}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <div className="va-legend-row">
          <span className="va-legend-item">
            <i className="va-dot va-dot-visitors" />
            Visitors
          </span>
          <span className="va-legend-item">
            <i className="va-dot va-dot-views" />
            Page Views
          </span>
        </div>

        <div className="va-svg-wrap">
          <svg viewBox="0 0 620 220" className="va-svg" role="img" aria-label="Visitors and Page Views chart">
            <defs>
              <linearGradient id="vaVisitorsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="vaViewsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {yTicks.map((t) => (
              <g key={t.val}>
                <line
                  x1="36"
                  y1={t.y}
                  x2="606"
                  y2={t.y}
                  className="va-grid-line"
                />
                <text x="28" y={t.y + 4} textAnchor="end" className="va-axis-text">
                  {t.val}
                </text>
              </g>
            ))}

            <path d={visitorArea} fill="url(#vaVisitorsGrad)" />
            <path d={pageViewArea} fill="url(#vaViewsGrad)" />

            <path d={visitorLine} className="va-line-visitors" />
            <path d={pageViewLine} className="va-line-views" />

            {coords.map((p) => (
              <text
                key={p.label}
                x={p.x}
                y="212"
                textAnchor="middle"
                className="va-axis-text"
              >
                {p.label}
              </text>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}