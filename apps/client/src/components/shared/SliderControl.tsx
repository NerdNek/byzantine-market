/**
 * SliderControl component — styled range slider for economic controls.
 * Uses amber/gold color from the design system.
 * @module components/shared/SliderControl
 */

interface SliderControlProps {
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly onChange: (value: number) => void;
  readonly unit?: string;
}

/**
 * Terminal-styled range slider with label and value readout.
 * @param props - Slider configuration
 * @returns Slider control element
 */
export function SliderControl({
  label,
  value,
  min,
  max,
  step,
  onChange,
  unit = '%',
}: SliderControlProps): JSX.Element {
  return (
    <div id={`slider-${label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-text-dim">{label}</span>
        <span className="text-amber phosphor-glow font-mono">
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e): void => onChange(Number(e.target.value))}
        className="w-full h-1 appearance-none bg-bg-surface-high cursor-pointer accent-amber"
      />
    </div>
  );
}
