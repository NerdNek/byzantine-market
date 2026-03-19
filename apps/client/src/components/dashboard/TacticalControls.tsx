/**
 * TacticalControls component — simulation play/pause controls.
 * @module components/dashboard/TacticalControls
 */

import { useGameStatus, useTick } from '../../hooks/useGameState';

/**
 * Dashboard tactical controls panel.
 * @returns Tactical controls panel
 */
export function TacticalControls(): JSX.Element {
  const status = useGameStatus();
  const tick = useTick();

  return (
    <div id="tactical-controls" className="terminal-border p-3" style={{ background: 'var(--bg-surface)' }}>
      <div className="text-xs mb-3" style={{ color: 'var(--text-dim)' }}>TACTICAL_CONTROLS</div>

      <div className="flex items-center justify-between text-xs mb-3">
        <span style={{ color: 'var(--text-secondary)' }}>STATUS:</span>
        <span className="font-mono phosphor-glow" style={{ color: 'var(--color-green)' }}>
          {(status ?? 'IDLE').toUpperCase()}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs mb-4">
        <span style={{ color: 'var(--text-secondary)' }}>TICK:</span>
        <span className="phosphor-glow font-mono" style={{ color: 'var(--color-green)' }}>{tick}</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className="px-3 py-2 text-xs terminal-border flicker-hover transition-colors" style={{ background: 'var(--bg-surface-high)', color: 'var(--color-green)' }}>
          ▶ START
        </button>
        <button type="button" className="px-3 py-2 text-xs terminal-border flicker-hover transition-colors" style={{ background: 'var(--bg-surface-high)', color: 'var(--color-amber)' }}>
          ⏸ PAUSE
        </button>
      </div>
    </div>
  );
}
