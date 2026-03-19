/**
 * TacticalControls component — quick-access game controls on the dashboard.
 * Provides simulation play/pause and speed controls.
 * @module components/dashboard/TacticalControls
 */

import { useGamePhase, useTick } from '../../hooks/useGameState';

/**
 * Dashboard tactical controls panel.
 * @returns Tactical controls panel
 */
export function TacticalControls(): JSX.Element {
  const phase = useGamePhase();
  const tick = useTick();

  return (
    <div id="tactical-controls" className="bg-bg-surface terminal-border p-3">
      <div className="text-xs text-text-dim mb-3">TACTICAL_CONTROLS</div>

      {/* Simulation Status */}
      <div className="flex items-center justify-between text-xs mb-3">
        <span className="text-text-secondary">PHASE:</span>
        <span
          className={`font-mono phosphor-glow ${
            phase === 'RUNNING' ? 'text-green' : phase === 'REVOLT' ? 'text-error-text' : 'text-amber'
          }`}
        >
          {phase}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs mb-4">
        <span className="text-text-secondary">TICK:</span>
        <span className="text-green phosphor-glow font-mono">{tick}</span>
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="px-3 py-2 text-xs bg-bg-surface-high text-green terminal-border flicker-hover transition-colors hover:bg-green hover:text-text-on-green"
        >
          ▶ START
        </button>
        <button
          type="button"
          className="px-3 py-2 text-xs bg-bg-surface-high text-amber terminal-border flicker-hover transition-colors hover:bg-amber hover:text-text-on-amber"
        >
          ⏸ PAUSE
        </button>
      </div>
    </div>
  );
}
