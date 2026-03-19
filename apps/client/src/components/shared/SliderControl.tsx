/**
 * SliderControl — custom pixel-slider matching TERMINAL_PROTOCOL_1987 aesthetic.
 * Track with filled portion, amber thumb with glow, tick marks below.
 * @module components/shared/SliderControl
 */

import { useRef, useCallback } from 'react';

interface TickMark {
  readonly label: string;
  readonly position: number;
}

interface SliderControlProps {
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly onChange: (value: number) => void;
  readonly unit?: string;
  readonly ticks?: readonly TickMark[];
  readonly critical?: number;
  readonly formatValue?: (value: number) => string;
}

/**
 * Custom styled range slider with terminal aesthetic.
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
  unit = '',
  ticks,
  critical,
  formatValue,
}: SliderControlProps): JSX.Element {
  const trackRef = useRef<HTMLDivElement>(null);
  const pct = ((value - min) / (max - min)) * 100;
  const isCritical = critical !== undefined && value >= critical;
  const accentColor = isCritical ? 'var(--color-error-container)' : 'var(--color-amber)';
  const displayValue = formatValue ? formatValue(value) : `${value}${unit}`;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      onChange(Number(e.target.value));
    },
    [onChange],
  );

  return (
    <div className="flex flex-col gap-1.5">
      {/* Label row */}
      <div className="flex items-center justify-between">
        <span className="uppercase font-mono" style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>
          {label}
        </span>
        <span
          className="font-mono phosphor-glow font-bold"
          style={{ fontSize: '0.6875rem', color: accentColor }}
        >
          {displayValue}
        </span>
      </div>

      {/* Track + Thumb */}
      <div ref={trackRef} className="relative h-4 flex items-center">
        {/* Track background */}
        <div className="absolute inset-x-0 h-1" style={{ background: 'var(--bg-surface-high)' }} />

        {/* Filled portion */}
        <div
          className="absolute left-0 h-1"
          style={{ width: `${pct}%`, background: accentColor }}
        />

        {/* Thumb */}
        <div
          className="absolute -translate-x-1/2 pointer-events-none"
          style={{
            left: `${pct}%`,
            width: '0.5rem',
            height: '1rem',
            top: '-0.125rem',
            background: accentColor,
            border: '1px solid var(--bg-surface)',
            boxShadow: `0 0 6px ${isCritical ? 'rgba(147,0,10,0.5)' : 'rgba(253,175,0,0.5)'}`,
          }}
        />

        {/* Invisible native range input */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
          style={{ height: '1rem' }}
        />
      </div>

      {/* Tick marks */}
      {ticks && ticks.length > 0 && (
        <div className="flex justify-between font-mono" style={{ fontSize: '0.5rem', color: 'var(--text-dim)' }}>
          {ticks.map((tick) => (
            <span key={tick.label}>{tick.label}</span>
          ))}
        </div>
      )}
    </div>
  );
}
