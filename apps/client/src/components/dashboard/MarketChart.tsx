/**
 * MarketChart component — live market price chart for Wood, Iron, Data.
 * Displays real-time price trends in the terminal aesthetic.
 * @module components/dashboard/MarketChart
 */

import { useMarketPrices } from '../../hooks/useGameState';

/**
 * Live market price display with resource breakdowns.
 * Will be enhanced with canvas-based charting in a later task.
 * @returns Market chart panel
 */
export function MarketChart(): JSX.Element {
  const prices = useMarketPrices();

  return (
    <div id="market-chart" className="bg-bg-surface terminal-border p-3">
      <div className="text-xs text-text-dim mb-3">LIVE_MARKET_FEED</div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-secondary">WOOD</span>
          <span className="text-green phosphor-glow font-mono">
            {prices.wood.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-secondary">IRON</span>
          <span className="text-amber phosphor-glow font-mono">
            {prices.iron.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-secondary">DATA</span>
          <span className="text-green-bright phosphor-glow font-mono">
            {prices.data.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Chart canvas placeholder */}
      <div className="mt-3 h-32 bg-bg-base grid-background terminal-border flex items-center justify-center">
        <span className="text-text-dim text-xs">CHART_RENDER_PENDING</span>
      </div>
    </div>
  );
}
