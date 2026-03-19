/**
 * SystemOverrides component — emergency action buttons.
 * Bailout, lockdown, patrol, and market reset controls.
 * @module components/intel/SystemOverrides
 */

import { SYSTEM_OVERRIDES } from '../../constants';

/** Variant-to-class mapping for override buttons */
const VARIANT_STYLES: Record<string, string> = {
  green: 'text-green hover:bg-green hover:text-text-on-green',
  amber: 'text-amber hover:bg-amber hover:text-text-on-amber',
  error: 'text-error-text hover:bg-error-container',
  dim: 'text-text-dim hover:bg-bg-surface-highest hover:text-text-primary',
} as const;

/**
 * System override buttons for emergency actions.
 * @returns System overrides panel
 */
export function SystemOverrides(): JSX.Element {
  return (
    <div id="system-overrides" className="bg-bg-surface terminal-border p-3">
      <div className="text-xs text-text-dim mb-3">SYSTEM_OVERRIDES</div>

      <div className="grid grid-cols-2 gap-2">
        {SYSTEM_OVERRIDES.map((override) => (
          <button
            key={override.id}
            id={`override-${override.id}`}
            type="button"
            className={`px-3 py-2 text-xs bg-bg-surface-high terminal-border flicker-hover transition-colors ${
              VARIANT_STYLES[override.variant]
            }`}
          >
            {override.label}
          </button>
        ))}
      </div>
    </div>
  );
}
