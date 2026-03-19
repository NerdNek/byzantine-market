/**
 * EconomicModulators component — slider controls for economic levers.
 * @module components/intel/EconomicModulators
 */

import { usePolicy } from '../../hooks/useGameState';
import { useGameStore } from '../../stores/gameStore';
import { SliderControl } from '../shared/SliderControl';

/**
 * Panel with economic modulator sliders.
 * @returns Economic modulators panel
 */
export function EconomicModulators(): JSX.Element {
  const policy = usePolicy();
  const updatePolicy = useGameStore((s) => s.updatePolicy);

  const taxRate = policy?.taxRate ?? 15;
  const interestRate = policy?.interestRate ?? 5;
  const scarcity = policy?.scarcity ?? 0;

  return (
    <div id="economic-modulators" className="terminal-border p-3" style={{ background: 'var(--bg-surface)' }}>
      <div className="text-xs mb-3" style={{ color: 'var(--text-dim)' }}>ECONOMIC_MODULATORS</div>

      <div className="space-y-4">
        <SliderControl
          label="TAX_RATE"
          value={taxRate}
          min={0}
          max={100}
          step={1}
          onChange={(v): void => updatePolicy({ taxRate: v })}
        />
        <SliderControl
          label="INTEREST_RATE"
          value={interestRate}
          min={0}
          max={200}
          step={0.5}
          onChange={(v): void => updatePolicy({ interestRate: v })}
        />
        <SliderControl
          label="SCARCITY"
          value={scarcity}
          min={0}
          max={2}
          step={1}
          onChange={(v): void => updatePolicy({ scarcity: v })}
        />
      </div>
    </div>
  );
}
