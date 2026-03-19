/**
 * GlitchAlert component — fixed bottom-right alert badge.
 * @module components/shared/GlitchAlert
 */

import { useRevoltPressure } from '../../hooks/useGameState';

/** Revolt threshold for showing the glitch alert */
const ALERT_THRESHOLD = 50;

/**
 * Fixed glitch alert badge when revolt pressure is high.
 * @returns Alert badge element or null
 */
export function GlitchAlert(): JSX.Element | null {
  const revoltPressure = useRevoltPressure();

  if (revoltPressure < ALERT_THRESHOLD) return null;

  return (
    <div
      id="glitch-alert"
      className="fixed bottom-4 right-4 z-50 md:bottom-4 px-3 py-2 terminal-border glitch-text"
      style={{ background: 'var(--color-error-container)' }}
    >
      <span className="text-xs phosphor-glow font-mono" style={{ color: 'var(--color-error-text)' }}>
        ⚠ REVOLT_PRESSURE: {revoltPressure.toFixed(1)}%
      </span>
    </div>
  );
}
