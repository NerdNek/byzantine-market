/**
 * MarketChart — live SVG chart for Wood, Iron, Data prices.
 * Three animated path lines with legend and data overlay.
 * @module components/dashboard/MarketChart
 */

import { useMemo } from 'react';
import { useGameState } from '../../hooks/useGameState';

/** Chart configuration */
const CHART_HEIGHT = 192;
const MAX_POINTS = 60;
const PRICE_CEIL = 120;

/** Resource line colors */
const LINE_COLORS: Record<string, { stroke: string; opacity: number; dash: string; width: number }> = {
  wood: { stroke: '#33FF33', opacity: 1, dash: '2 1', width: 1 },
  iron: { stroke: '#fdaf00', opacity: 1, dash: '', width: 1 },
  data: { stroke: '#76ff65', opacity: 0.6, dash: '', width: 0.5 },
} as const;

/** Build an SVG path d-string from an array of values */
function buildPath(values: number[], w: number, h: number): string {
  if (values.length === 0) return '';
  const stepX = w / Math.max(values.length - 1, 1);
  return values
    .map((v, i) => {
      const x = i * stepX;
      const y = h - (Math.min(v, PRICE_CEIL) / PRICE_CEIL) * h;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

/**
 * Live market chart with three SVG price lines.
 * @returns Market chart panel
 */
export function MarketChart(): JSX.Element {
  const { gameState } = useGameState();
  const prices = gameState?.prices ?? [];

  // Extract latest price per resource
  const latest = useMemo(() => {
    const map: Record<string, number> = { wood: 0, iron: 0, data: 0 };
    for (const p of prices) {
      map[p.resource] = p.price;
    }
    return map;
  }, [prices]);

  // Build mock historical data (for visual — will use real history later)
  const woodHistory = useMemo(() => generateHistory(latest['wood'] ?? 10, MAX_POINTS), [latest]);
  const ironHistory = useMemo(() => generateHistory(latest['iron'] ?? 25, MAX_POINTS), [latest]);
  const dataHistory = useMemo(() => generateHistory(latest['data'] ?? 50, MAX_POINTS), [latest]);

  return (
    <div
      id="market-chart"
      className="flex-1 relative overflow-hidden p-4"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid rgba(60,75,54,0.1)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-bold uppercase tracking-widest" style={{ fontSize: '0.75rem', color: 'var(--text-primary)' }}>
          Live Market Chart
        </span>
        <span className="phosphor-glow" style={{ fontSize: '0.5rem', color: 'var(--color-amber)' }}>
          ● LIVE_FEED
        </span>
      </div>

      {/* SVG Chart */}
      <div className="relative" style={{ height: `${CHART_HEIGHT}px` }}>
        {/* Data overlay */}
        <div className="absolute top-2 left-4 z-10 font-mono" style={{ fontSize: '0.5rem', opacity: 0.5 }}>
          <div style={{ color: '#33FF33' }}>W: {(latest['wood'] ?? 0).toFixed(1)}</div>
          <div style={{ color: '#fdaf00' }}>I: {(latest['iron'] ?? 0).toFixed(1)}</div>
          <div style={{ color: '#76ff65' }}>D: {(latest['data'] ?? 0).toFixed(1)}</div>
        </div>

        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 400 ${CHART_HEIGHT}`}
          preserveAspectRatio="none"
          style={{
            borderLeft: '1px solid rgba(60,75,54,0.2)',
            borderBottom: '1px solid rgba(60,75,54,0.2)',
          }}
        >
          {/* Wood */}
          <path
            d={buildPath(woodHistory, 400, CHART_HEIGHT)}
            fill="none"
            stroke={LINE_COLORS['wood']!.stroke}
            strokeWidth={LINE_COLORS['wood']!.width}
            strokeDasharray={LINE_COLORS['wood']!.dash}
            opacity={LINE_COLORS['wood']!.opacity}
            style={{ transition: 'd 0.3s ease' }}
          />
          {/* Iron */}
          <path
            d={buildPath(ironHistory, 400, CHART_HEIGHT)}
            fill="none"
            stroke={LINE_COLORS['iron']!.stroke}
            strokeWidth={LINE_COLORS['iron']!.width}
            opacity={LINE_COLORS['iron']!.opacity}
            style={{ transition: 'd 0.3s ease' }}
          />
          {/* Data */}
          <path
            d={buildPath(dataHistory, 400, CHART_HEIGHT)}
            fill="none"
            stroke={LINE_COLORS['data']!.stroke}
            strokeWidth={LINE_COLORS['data']!.width}
            opacity={LINE_COLORS['data']!.opacity}
            style={{ transition: 'd 0.3s ease' }}
          />
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <LegendTile label="WOOD" color="#33FF33" price={latest['wood'] ?? 0} />
        <LegendTile label="IRON" color="#fdaf00" price={latest['iron'] ?? 0} />
        <LegendTile label="DATA" color="#76ff65" price={latest['data'] ?? 0} />
      </div>
    </div>
  );
}

/** Legend tile component */
function LegendTile({ label, color, price }: { label: string; color: string; price: number }): JSX.Element {
  return (
    <div className="p-2" style={{ border: '1px solid rgba(60,75,54,0.2)', fontSize: '0.5rem' }}>
      <div className="uppercase font-mono" style={{ color }}>{label}</div>
      <div className="font-bold text-xs" style={{ color: 'var(--text-primary)' }}>{price.toFixed(2)}</div>
    </div>
  );
}

/** Generate mock historical data centered around a value */
function generateHistory(current: number, points: number): number[] {
  const history: number[] = [];
  let val = current * 0.7;
  for (let i = 0; i < points; i++) {
    val += (Math.random() - 0.48) * 3;
    val = Math.max(1, val);
    history.push(val);
  }
  // Ensure last point is close to current
  history[history.length - 1] = current;
  return history;
}
