/**
 * TopBar — fixed navigation bar at the top of all screens.
 * Displays logo, stat pills (GDP, TAX, AGENTS, REVOLT, TICK),
 * and Material Symbols icon buttons.
 * @module components/layout/TopBar
 */

import type { GameState } from '@byzantine-market/shared/src/types';
import { GDP_WIN_TARGET, REVOLT_LOSE_THRESHOLD } from '@byzantine-market/shared/src/constants';

interface TopBarProps {
  readonly gameState: GameState | null;
}

/** Inline mini progress bar for stat pills */
function MiniBar({ value, max, color }: { value: number; max: number; color: string }): JSX.Element {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <span
      className="inline-block w-12 h-1.5 rounded-full ml-1 align-middle"
      style={{ background: 'var(--bg-surface-high)' }}
    >
      <span
        className="block h-full rounded-full"
        style={{ width: `${pct}%`, background: color }}
      />
    </span>
  );
}

/**
 * Fixed top bar with logo, stat pills, and icon buttons.
 * @param props - TopBar props with nullable game state
 * @returns TopBar element
 */
export function TopBar({ gameState }: TopBarProps): JSX.Element {
  const tick = gameState?.tick ?? 0;
  const gdp = gameState?.gdp ?? 0;
  const taxRate = gameState?.policy.taxRate ?? 0;
  const agentCount = gameState?.agents.length ?? 0;
  const revolt = gameState?.revoltPressure ?? 0;

  return (
    <header
      id="topbar"
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4"
      style={{
        height: 'var(--topbar-height)',
        background: 'var(--bg-base)',
        borderBottom: '1px solid rgba(60,75,54,0.2)',
        boxShadow: '0 0 5px rgba(51,255,51,0.4)',
      }}
    >
      {/* Logo */}
      <span
        className="phosphor-glow font-bold tracking-widest whitespace-nowrap"
        style={{ color: 'var(--color-green)', fontSize: '1.125rem' }}
      >
        TERMINAL_PROTOCOL_1987
      </span>

      {/* Stat Pills — hidden on mobile */}
      <nav className="hidden md:flex items-center gap-1 font-mono tracking-tighter" style={{ fontSize: '0.6875rem' }}>
        {/* GDP */}
        <button
          type="button"
          className="flex items-center gap-1 px-2 py-1 border-b-2 uppercase transition-colors hover:bg-green hover:text-bg-base"
          style={{ borderColor: 'var(--color-green)', color: 'var(--text-primary)' }}
        >
          <span style={{ color: 'var(--text-dim)' }}>GDP</span>
          <span className="phosphor-glow" style={{ color: 'var(--color-green)' }}>{gdp.toLocaleString()}</span>
          <MiniBar value={gdp} max={GDP_WIN_TARGET} color="var(--color-green)" />
        </button>

        {/* TAX */}
        <button
          type="button"
          className="flex items-center gap-1 px-2 py-1 uppercase transition-colors hover:bg-green hover:text-bg-base"
          style={{ color: 'var(--text-primary)' }}
        >
          <span style={{ color: 'var(--text-dim)' }}>TAX</span>
          <span className="phosphor-glow" style={{ color: 'var(--color-amber)' }}>{taxRate}%</span>
        </button>

        {/* AGENTS */}
        <button
          type="button"
          className="flex items-center gap-1 px-2 py-1 uppercase transition-colors hover:bg-green hover:text-bg-base"
          style={{ color: 'var(--text-primary)' }}
        >
          <span style={{ color: 'var(--text-dim)' }}>AGENTS</span>
          <span className="phosphor-glow" style={{ color: 'var(--color-green)' }}>{agentCount}</span>
        </button>

        {/* REVOLT */}
        <button
          type="button"
          className="flex items-center gap-1 px-2 py-1 uppercase transition-colors hover:bg-green hover:text-bg-base"
          style={{ color: 'var(--text-primary)' }}
        >
          <span style={{ color: 'var(--text-dim)' }}>REVOLT</span>
          <span
            className="phosphor-glow"
            style={{ color: revolt > 75 ? 'var(--color-error-text)' : revolt > 50 ? 'var(--color-amber)' : 'var(--color-green)' }}
          >
            {revolt.toFixed(1)}%
          </span>
          <MiniBar
            value={revolt}
            max={REVOLT_LOSE_THRESHOLD}
            color={revolt > 75 ? 'var(--color-error-container)' : revolt > 50 ? 'var(--color-amber)' : 'var(--color-green)'}
          />
        </button>

        {/* TICK */}
        <button
          type="button"
          className="flex items-center gap-1 px-2 py-1 uppercase transition-colors hover:bg-green hover:text-bg-base"
          style={{ color: 'var(--text-primary)' }}
        >
          <span style={{ color: 'var(--text-dim)' }}>TICK</span>
          <span className="phosphor-glow" style={{ color: 'var(--color-green)' }}>{tick}</span>
        </button>
      </nav>

      {/* Icon Buttons */}
      <div className="flex items-center gap-3">
        <button type="button" className="flicker-hover" style={{ color: 'var(--color-green)' }} aria-label="Security">
          <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>security</span>
        </button>
        <button type="button" className="flicker-hover" style={{ color: 'var(--color-green)' }} aria-label="Monitoring">
          <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>monitoring</span>
        </button>
        <button type="button" className="flicker-hover" style={{ color: 'var(--color-green)' }} aria-label="Stats">
          <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>query_stats</span>
        </button>
      </div>
    </header>
  );
}
