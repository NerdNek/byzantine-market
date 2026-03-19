/**
 * EconomicModulators component — slider controls for economic levers.
 * Allows player to adjust tax rate, interest rate, and resource scarcity.
 * @module components/intel/EconomicModulators
 */

import { useControls } from '../../hooks/useGameState';
import { useGameStore } from '../../stores/gameStore';
import { SliderControl } from '../shared/SliderControl';
import { SLIDER_CONFIG } from '../../constants';

/**
 * Panel with economic modulator sliders.
 * @returns Economic modulators panel
 */
export function EconomicModulators(): JSX.Element {
  const controls = useControls();
  const updateControl = useGameStore((state) => state.updateControl);

  return (
    <div id="economic-modulators" className="bg-bg-surface terminal-border p-3">
      <div className="text-xs text-text-dim mb-3">ECONOMIC_MODULATORS</div>

      <div className="space-y-4">
        <SliderControl
          label={SLIDER_CONFIG.TAX_RATE.label}
          value={controls.taxRate}
          min={SLIDER_CONFIG.TAX_RATE.min}
          max={SLIDER_CONFIG.TAX_RATE.max}
          step={SLIDER_CONFIG.TAX_RATE.step}
          onChange={(v): void => updateControl('taxRate', v)}
        />
        <SliderControl
          label={SLIDER_CONFIG.INTEREST_RATE.label}
          value={controls.interestRate}
          min={SLIDER_CONFIG.INTEREST_RATE.min}
          max={SLIDER_CONFIG.INTEREST_RATE.max}
          step={SLIDER_CONFIG.INTEREST_RATE.step}
          onChange={(v): void => updateControl('interestRate', v)}
        />
        <SliderControl
          label={SLIDER_CONFIG.WOOD_SCARCITY.label}
          value={controls.woodScarcity}
          min={SLIDER_CONFIG.WOOD_SCARCITY.min}
          max={SLIDER_CONFIG.WOOD_SCARCITY.max}
          step={SLIDER_CONFIG.WOOD_SCARCITY.step}
          onChange={(v): void => updateControl('woodScarcity', v)}
        />
        <SliderControl
          label={SLIDER_CONFIG.IRON_SCARCITY.label}
          value={controls.ironScarcity}
          min={SLIDER_CONFIG.IRON_SCARCITY.min}
          max={SLIDER_CONFIG.IRON_SCARCITY.max}
          step={SLIDER_CONFIG.IRON_SCARCITY.step}
          onChange={(v): void => updateControl('ironScarcity', v)}
        />
        <SliderControl
          label={SLIDER_CONFIG.DATA_SCARCITY.label}
          value={controls.dataScarcity}
          min={SLIDER_CONFIG.DATA_SCARCITY.min}
          max={SLIDER_CONFIG.DATA_SCARCITY.max}
          step={SLIDER_CONFIG.DATA_SCARCITY.step}
          onChange={(v): void => updateControl('dataScarcity', v)}
        />
      </div>
    </div>
  );
}
