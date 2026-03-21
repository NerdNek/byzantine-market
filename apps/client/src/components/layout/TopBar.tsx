/**
 * TopBar — live game stats with mini progress bars and status badge.
 * @module components/layout/TopBar
 */

import { useGameState } from '../../hooks/useGameState';
import { selectRevoltColor, selectGdpPercent, selectStatusLabel } from '../../stores/gameStore';

/**
 * Top bar with live stat pills and status badge.
 * @returns TopBar element
 */
export function TopBar(): JSX.Element {
  const { gameState, localPolicy, totalAgents, connectionStatus } = useGameState();

  const gdp = gameState?.gdp ?? 0;
  const revoltPressure = gameState?.revoltPressure ?? 0;
  const tick = gameState?.tick ?? 0;

  const gdpPercent = selectGdpPercent(gdp);
  const revoltColor = selectRevoltColor(revoltPressure);
  const statusLabel = selectStatusLabel(gameState);

  const isWin = statusLabel === 'YOU WIN';
  const isImminent = statusLabel === 'REVOLUTION IMMINENT';

  return (
    <header
      id="topbar"
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4"
      style={{
        height: 'var(--topbar-height)',
        background: 'var(--bg-base)',
        borderBottom: '1px solid rgba(60,75,54,0.15)',
      }}
    >
      {/* Logo */}
      <div
        className="font-black tracking-widest phosphor-glow shrink-0"
        style={{ fontSize: '0.875rem', color: 'var(--color-green)' }}
      >
        TERMINAL_PROTOCOL_1987
      </div>

      {/* Stat Pills */}
      <div className="hidden md:flex items-center gap-6">
        {/* GDP */}
        <StatPill
          label="GDP"
          value={`₿${gdp.toLocaleString()}`}
          barPercent={gdpPercent}
          barColor="var(--color-amber)"
          valueColor="var(--color-green)"
        />

        {/* TAX */}
        <StatPill
          label="TAX"
          value={`${localPolicy.taxRate}%`}
          valueColor="var(--color-amber)"
        />

        {/* AGENTS */}
        <StatPill
          label="AGENTS"
          value={String(totalAgents)}
          valueColor="var(--text-primary)"
        />

        {/* REVOLT */}
        <StatPill
          label="REVOLT"
          value={`${revoltPressure.toFixed(1)}%`}
          barPercent={revoltPressure}
          barColor={revoltColor}
          valueColor={revoltColor}
        />

        {/* TICK */}
        <StatPill
          label="TICK"
          value={String(tick)}
          valueColor="var(--text-primary)"
        />
      </div>

      {/* Right: Status + Icons */}
      <div className="flex items-center gap-3">
        {/* Status badge */}
        <span
          className={`font-bold uppercase tracking-wider ${isImminent ? 'animate-pulse' : ''}`}
          style={{
            fontSize: '0.6rem',
            color: isWin ? '#ffd700' : revoltColor,
          }}
        >
          {statusLabel}
        </span>

        {/* Connection indicator */}
        <span
          className="w-2 h-2 rounded-full"
          style={{
            background: connectionStatus === 'connected' ? 'var(--color-green)'
              : connectionStatus === 'connecting' ? 'var(--color-amber)'
              : 'var(--color-error-container)',
          }}
          title={connectionStatus.toUpperCase()}
        />

        {/* Icon buttons */}
        <span className="material-symbols-outlined cursor-pointer hidden md:block" style={{ fontSize: '1.125rem', color: 'var(--text-dim)' }}>
          public
        </span>
        <span className="material-symbols-outlined cursor-pointer hidden md:block" style={{ fontSize: '1.125rem', color: 'var(--text-dim)' }}>
          bar_chart
        </span>
        <span className="material-symbols-outlined cursor-pointer hidden md:block" style={{ fontSize: '1.125rem', color: 'var(--text-dim)' }}>
          search
        </span>
      </div>
    </header>
  );
}

/** Individual stat pill with optional mini progress bar */
function StatPill({
  label,
  value,
  barPercent,
  barColor,
  valueColor,
}: {
  readonly label: string;
  readonly value: string;
  readonly barPercent?: number;
  readonly barColor?: string;
  readonly valueColor: string;
}): JSX.Element {
  return (
    <div className="flex items-center gap-1.5 group cursor-default">
      <span className="font-bold uppercase" style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>
        {label}
      </span>
      <span className="font-bold font-mono phosphor-glow" style={{ fontSize: '0.6875rem', color: valueColor }}>
        {value}
      </span>
      {barPercent !== undefined && barColor && (
        <div className="w-16 h-1 ml-1" style={{ background: 'var(--bg-surface-high)' }}>
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${Math.min(barPercent, 100)}%`, background: barColor }}
          />
        </div>
      )}
    </div>
  );
}
