/**
 * TopBar component — fixed navigation bar at the top of all screens.
 * Displays logo, nav stats, and icon buttons.
 * @module components/layout/TopBar
 */

import { useGDP, useRevoltPressure, useTreasury, useConnectionStatus } from '../../hooks/useGameState';

/** TopBar height uses var(--topbar-height) from design tokens */
export function TopBar(): JSX.Element {
  const { gdp, gdpTarget } = useGDP();
  const revoltPressure = useRevoltPressure();
  const treasury = useTreasury();
  const connectionStatus = useConnectionStatus();

  return (
    <header
      id="topbar"
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-bg-base terminal-border border-t-0 border-x-0 px-4"
      style={{ height: 'var(--topbar-height)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-green phosphor-glow text-sm font-bold tracking-widest">
          BYZANTINE_MARKET
        </span>
        <span className="text-text-dim text-xs">
          // TERMINAL_PROTOCOL_1987
        </span>
      </div>

      {/* Nav Stats */}
      <nav className="hidden md:flex items-center gap-6 text-xs">
        <div className="flex items-center gap-1">
          <span className="text-text-dim">GDP:</span>
          <span className="text-green phosphor-glow font-mono">
            {gdp.toLocaleString()}
          </span>
          <span className="text-text-dim">/ {gdpTarget.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-text-dim">REVOLT:</span>
          <span
            className={`font-mono phosphor-glow ${
              revoltPressure > 75 ? 'text-error-text' : revoltPressure > 50 ? 'text-amber' : 'text-green'
            }`}
          >
            {revoltPressure.toFixed(1)}%
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-text-dim">TREASURY:</span>
          <span className="text-amber phosphor-glow font-mono">
            {treasury.toLocaleString()}
          </span>
        </div>
      </nav>

      {/* Status Indicator */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 text-xs">
          <div
            className={`w-2 h-2 rounded-full ${
              connectionStatus === 'CONNECTED'
                ? 'bg-green'
                : connectionStatus === 'CONNECTING'
                ? 'bg-amber'
                : 'bg-error-container'
            }`}
          />
          <span className="text-text-dim">{connectionStatus}</span>
        </div>
      </div>
    </header>
  );
}
