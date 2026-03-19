/**
 * StatusBadge component — colored badge for severity/status indicators.
 * @module components/shared/StatusBadge
 */

import type { IntelSeverity } from '../../types';

interface StatusBadgeProps {
  readonly severity: IntelSeverity;
  readonly label?: string;
}

/** Background color mapping for severity levels */
const SEVERITY_STYLES: Record<IntelSeverity, string> = {
  INFO: 'bg-bg-surface-high text-text-secondary',
  WARNING: 'bg-amber/20 text-amber',
  CRITICAL: 'bg-error-container/30 text-error-text',
  EMERGENCY: 'bg-error-container text-error-text',
} as const;

/**
 * Renders a severity badge with appropriate color coding.
 * @param props - Badge configuration
 * @returns Badge element
 */
export function StatusBadge({ severity, label }: StatusBadgeProps): JSX.Element {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-mono ${SEVERITY_STYLES[severity]}`}
    >
      {label ?? severity}
    </span>
  );
}
