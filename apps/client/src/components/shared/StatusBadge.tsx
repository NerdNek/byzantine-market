/**
 * StatusBadge component — colored badge for severity indicators.
 * @module components/shared/StatusBadge
 */

import type { LogEvent } from '@byzantine-market/shared/src/types';

interface StatusBadgeProps {
  readonly severity: LogEvent['severity'];
  readonly label?: string;
}

/** Background color mapping for severity levels */
const SEVERITY_STYLES: Record<LogEvent['severity'], string> = {
  info: 'bg-bg-surface-high text-text-secondary',
  warn: 'text-amber',
  danger: 'text-error-text',
  good: 'text-green',
} as const;

/**
 * Renders a severity badge with appropriate color coding.
 * @param props - Badge configuration
 * @returns Badge element
 */
export function StatusBadge({ severity, label }: StatusBadgeProps): JSX.Element {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-xs font-mono ${SEVERITY_STYLES[severity]}`}>
      {label ?? severity.toUpperCase()}
    </span>
  );
}
