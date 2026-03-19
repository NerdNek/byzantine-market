/**
 * TacticalControls — slider controls, toggles, and terminal command bar.
 * @module components/dashboard/TacticalControls
 */

import { useState, useEffect } from 'react';
import { usePolicy } from '../../hooks/useGameState';
import { useGameStore } from '../../stores/gameStore';
import { SliderControl } from '../shared/SliderControl';
import { CursorBlink } from '../shared/CursorBlink';
import { TAX, INTEREST, SCARCITY_LABELS } from '@byzantine-market/shared/src/constants';

/** Random terminal commands for visual cycling */
const TERMINAL_COMMANDS = [
  'SCANNING_AGENT_REGISTERS...',
  'CALCULATING_MARKET_DRIFT...',
  'SYNCING_PATROL_VECTORS...',
  'COMPILING_TAX_LEDGER...',
  'DECRYPTING_BM_SIGNALS...',
  'UPDATING_GDP_FORECAST...',
  'ANALYZING_REVOLT_METRICS...',
  'POLLING_RESOURCE_NODES...',
] as const;

/**
 * Pixel toggle switch component.
 */
function ToggleSwitch({ active, label, onToggle }: {
  active: boolean;
  label: string;
  onToggle: () => void;
}): JSX.Element {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex items-center justify-between w-full p-2 cursor-pointer transition-colors"
      style={{
        border: '1px solid rgba(60,75,54,0.2)',
        background: 'transparent',
      }}
    >
      <span className="uppercase font-mono" style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>
        {label}
      </span>
      <div
        className="relative flex items-center"
        style={{
          width: '2rem',
          height: '1rem',
          background: active ? 'var(--color-green)' : 'var(--bg-surface-highest)',
          transition: 'background 150ms',
        }}
      >
        <div
          style={{
            width: '0.6rem',
            height: '0.6rem',
            background: '#ffffff',
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            left: active ? 'calc(100% - 0.8rem)' : '0.2rem',
            transition: 'left 150ms',
          }}
        />
      </div>
    </button>
  );
}

/**
 * Tactical controls panel with sliders, toggles, and terminal bar.
 * @returns Tactical controls panel
 */
export function TacticalControls(): JSX.Element {
  const policy = usePolicy();
  const updatePolicy = useGameStore((s) => s.updatePolicy);

  const taxRate = policy?.taxRate ?? TAX.NOMINAL;
  const interestRate = policy?.interestRate ?? INTEREST.TARGET;
  const scarcity = policy?.scarcity ?? 0;
  const patrolActive = policy?.patrolActive ?? false;
  const lockdownActive = policy?.lockdownActive ?? false;

  // Terminal command cycling
  const [cmdIndex, setCmdIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCmdIndex((prev) => (prev + 1) % TERMINAL_COMMANDS.length);
    }, 3000);
    return (): void => clearInterval(interval);
  }, []);

  /** Scarcity value formatter */
  const formatScarcity = (v: number): string => {
    if (v >= SCARCITY_LABELS.length) return SCARCITY_LABELS[SCARCITY_LABELS.length - 1] ?? '';
    return SCARCITY_LABELS[Math.floor(v)] ?? '';
  };

  return (
    <div
      id="tactical-controls"
      className="p-4"
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid rgba(60,75,54,0.1)',
      }}
    >
      {/* Title */}
      <div
        className="font-bold uppercase tracking-wider mb-4"
        style={{ fontSize: '0.7rem', color: 'var(--color-green)' }}
      >
        Tactical Overrides
      </div>

      {/* Sliders */}
      <div className="space-y-5">
        <SliderControl
          label="TAXATION_RATE"
          value={taxRate}
          min={TAX.MIN}
          max={TAX.MAX}
          step={1}
          onChange={(v): void => updatePolicy({ taxRate: v })}
          unit="%"
          critical={TAX.CRITICAL}
          ticks={[
            { label: 'MIN_00', position: 0 },
            { label: `NOMINAL_${TAX.NOMINAL}`, position: TAX.NOMINAL },
            { label: `CRITICAL_${TAX.CRITICAL}`, position: TAX.CRITICAL },
          ]}
        />

        <SliderControl
          label="INTEREST_YIELD"
          value={interestRate}
          min={INTEREST.MIN}
          max={INTEREST.MAX}
          step={0.5}
          onChange={(v): void => updatePolicy({ interestRate: v })}
          unit="%"
          critical={INTEREST.HYPER * 10}
          ticks={[
            { label: 'LOWER_0.0', position: 0 },
            { label: `TARGET_${INTEREST.TARGET}`, position: INTEREST.TARGET },
            { label: `HYPER_${INTEREST.HYPER}`, position: INTEREST.HYPER },
          ]}
        />

        <SliderControl
          label="RESOURCE_SCARCITY"
          value={scarcity}
          min={0}
          max={SCARCITY_LABELS.length - 1}
          step={1}
          onChange={(v): void => updatePolicy({ scarcity: v })}
          critical={SCARCITY_LABELS.length - 1}
          formatValue={formatScarcity}
          ticks={SCARCITY_LABELS.map((l, i) => ({ label: l, position: i }))}
        />
      </div>

      {/* Toggles */}
      <div className="mt-5 space-y-1">
        <ToggleSwitch
          label="PATROL_UNITS"
          active={patrolActive}
          onToggle={(): void => updatePolicy({ patrolActive: !patrolActive })}
        />
        <ToggleSwitch
          label="BAILOUT_PROTOCOL"
          active={lockdownActive}
          onToggle={(): void => updatePolicy({ lockdownActive: !lockdownActive })}
        />
      </div>

      {/* Terminal Command Bar */}
      <div
        className="mt-4 p-2 font-mono"
        style={{
          fontSize: '0.6rem',
          background: 'var(--bg-deepest)',
          border: '1px solid rgba(60,75,54,0.3)',
        }}
      >
        <span className="font-bold" style={{ color: 'var(--color-green)' }}>$ </span>
        <span style={{ color: 'var(--text-primary)' }}>{TERMINAL_COMMANDS[cmdIndex]}</span>
        <CursorBlink className="ml-1" />
      </div>
    </div>
  );
}
