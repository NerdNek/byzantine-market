/**
 * EconomicModulators — slider controls for TAX, INTEREST, and SCARCITY.
 * Each slider uses the terminal-slider CSS class with debounced dispatch.
 * @module components/intel/EconomicModulators
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePolicy } from '../../hooks/useGameState';
import { useGameStore } from '../../stores/gameStore';
import { TAX, SCARCITY_LABELS } from '@byzantine-market/shared/src/constants';
import type { PlayerPolicy } from '@byzantine-market/shared/src/types';

/** Debounce delay for slider dispatch */
const DEBOUNCE_MS = 200;

/** Get scarcity label from value */
function scarcityLabel(v: number): string {
  if (v <= 3) return 'LOW';
  if (v <= 6) return 'MEDIUM';
  if (v <= 8) return 'HIGH';
  return 'CRITICAL';
}

/** Get scarcity color from value */
function scarcityColor(v: number): string {
  if (v < 4) return 'var(--color-green)';
  if (v <= 6) return 'var(--color-amber)';
  return 'var(--color-error-container)';
}

/** Get tax display color */
function taxColor(v: number): string {
  if (v < 30) return 'var(--color-amber)';
  if (v < 50) return 'var(--color-amber)';
  return 'var(--color-error-container)';
}

/**
 * Economic modulators panel with three styled sliders.
 * @returns Economic modulators panel
 */
export function EconomicModulators(): JSX.Element {
  const policy = usePolicy();
  const updatePolicy = useGameStore((s) => s.updatePolicy);

  const [taxRate, setTaxRate] = useState(policy?.taxRate ?? TAX.NOMINAL);
  const [interest, setInterest] = useState(policy?.interestRate ?? 25);
  const [scarcity, setScarcity] = useState(policy?.scarcity ?? 0);

  // Sync from server updates
  useEffect(() => {
    if (policy) {
      setTaxRate(policy.taxRate);
      setInterest(policy.interestRate);
      setScarcity(policy.scarcity);
    }
  }, [policy]);

  // Debounced dispatch
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const debouncedUpdate = useCallback(
    (update: Partial<PlayerPolicy>): void => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        updatePolicy(update);
      }, DEBOUNCE_MS);
    },
    [updatePolicy],
  );

  const interestDisplay = (interest * 0.075).toFixed(1);

  return (
    <div
      id="economic-modulators"
      className="p-4 space-y-8"
      style={{
        background: 'var(--bg-surface-high)',
        border: '1px solid rgba(60,75,54,0.15)',
      }}
    >
      {/* Section title */}
      <div
        className="font-bold tracking-widest pb-1"
        style={{
          fontSize: '0.6875rem',
          color: 'var(--color-amber)',
          borderBottom: '1px solid rgba(60,75,54,0.2)',
        }}
      >
        ECONOMIC_MODULATORS
      </div>

      {/* TAX_RATE */}
      <div>
        <div className="flex justify-between items-end mb-2">
          <span className="font-bold uppercase" style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>
            TAX_RATE_PERCENTAGE
          </span>
          <span className="text-2xl font-bold" style={{ color: taxColor(taxRate) }}>
            {taxRate}
          </span>
        </div>
        <input
          type="range"
          className={`terminal-slider${taxRate >= 50 ? ' critical' : ''}`}
          min={0}
          max={100}
          step={1}
          value={taxRate}
          onChange={(e): void => {
            const v = Number(e.target.value);
            setTaxRate(v);
            debouncedUpdate({ taxRate: v });
          }}
        />
        <div className="flex justify-between font-mono" style={{ fontSize: '0.5rem', color: 'var(--text-dim)' }}>
          <span>MIN_00</span>
          <span>NOMINAL_15</span>
          <span>CRITICAL_80</span>
        </div>
      </div>

      {/* INTEREST_INDEX */}
      <div>
        <div className="flex justify-between items-end mb-2">
          <span className="font-bold uppercase" style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>
            INTEREST_INDEX
          </span>
          <span className="text-2xl font-bold" style={{ color: 'var(--color-amber)' }}>
            {interestDisplay}%
          </span>
        </div>
        <input
          type="range"
          className="terminal-slider"
          min={0}
          max={200}
          step={1}
          value={interest}
          onChange={(e): void => {
            const v = Number(e.target.value);
            setInterest(v);
            debouncedUpdate({ interestRate: v });
          }}
        />
        <div className="flex justify-between font-mono" style={{ fontSize: '0.5rem', color: 'var(--text-dim)' }}>
          <span>LOWER_0.0</span>
          <span>TARGET_2.5</span>
          <span>HYPER_15.0</span>
        </div>
      </div>

      {/* SCARCITY_THRESHOLD */}
      <div>
        <div className="flex justify-between items-end mb-2">
          <span className="font-bold uppercase" style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>
            SCARCITY_THRESHOLD
          </span>
          <span className="text-2xl font-bold" style={{ color: scarcityColor(scarcity) }}>
            {scarcityLabel(scarcity)}
          </span>
        </div>
        <input
          type="range"
          className={`terminal-slider${scarcity >= 7 ? ' critical' : ''}`}
          min={0}
          max={10}
          step={1}
          value={scarcity}
          onChange={(e): void => {
            const v = Number(e.target.value);
            setScarcity(v);
            debouncedUpdate({ scarcity: v });
          }}
        />
        <div className="flex justify-between font-mono" style={{ fontSize: '0.5rem', color: 'var(--text-dim)' }}>
          {SCARCITY_LABELS.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
