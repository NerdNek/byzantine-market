/**
 * GlitchAlert component — fixed bottom-right alert badge with glitch animation.
 * Shows system alerts and warnings globally across all screens.
 * @module components/shared/GlitchAlert
 */

import { useRevoltPressure } from '../../hooks/useGameState';

/** Revolt pressure threshold for showing the alert */
const ALERT_THRESHOLD = 50;

/**
 * Fixed-position glitch alert badge displayed when revolt pressure is high.
 * @returns Alert badge element or null
 */
export function GlitchAlert(): JSX.Element | null {
  const revoltPressure = useRevoltPressure();

  if (revoltPressure < ALERT_THRESHOLD) return null;

  return (
    <div
      id="glitch-alert"
      className="fixed bottom-4 right-4 z-50 md:bottom-4 px-3 py-2 bg-error-container terminal-border glitch-text"
    >
      <span className="text-xs text-error-text phosphor-glow font-mono">
        ⚠ REVOLT_PRESSURE: {revoltPressure.toFixed(1)}%
      </span>
    </div>
  );
}
