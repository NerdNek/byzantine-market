/**
 * MarketChart component — live market price display.
 * @module components/dashboard/MarketChart
 */

import { useMarketPrices } from '../../hooks/useGameState';

/**
 * Live market price display with resource breakdowns.
 * @returns Market chart panel
 */
export function MarketChart(): JSX.Element {
  const prices = useMarketPrices();

  const woodPrice = prices.find((p) => p.resource === 'wood')?.price ?? 0;
  const ironPrice = prices.find((p) => p.resource === 'iron')?.price ?? 0;
  const dataPrice = prices.find((p) => p.resource === 'data')?.price ?? 0;

  return (
    <div id="market-chart" className="terminal-border p-3" style={{ background: 'var(--bg-surface)' }}>
      <div className="text-xs mb-3" style={{ color: 'var(--text-dim)' }}>LIVE_MARKET_FEED</div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span style={{ color: 'var(--text-secondary)' }}>WOOD</span>
          <span className="phosphor-glow font-mono" style={{ color: 'var(--color-green)' }}>{woodPrice.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span style={{ color: 'var(--text-secondary)' }}>IRON</span>
          <span className="phosphor-glow font-mono" style={{ color: 'var(--color-amber)' }}>{ironPrice.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span style={{ color: 'var(--text-secondary)' }}>DATA</span>
          <span className="phosphor-glow font-mono" style={{ color: 'var(--color-green-bright)' }}>{dataPrice.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-3 h-32 grid-background terminal-border flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <span className="text-xs" style={{ color: 'var(--text-dim)' }}>CHART_RENDER_PENDING</span>
      </div>
    </div>
  );
}
