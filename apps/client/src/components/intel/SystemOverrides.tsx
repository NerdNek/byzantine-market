/**
 * SystemOverrides — patrol toggle, bailout, lockdown buttons, and hardware dots.
 * @module components/intel/SystemOverrides
 */

import { usePolicy } from '../../hooks/useGameState';
import { useGameStore } from '../../stores/gameStore';

/**
 * System overrides panel with action buttons.
 * @returns System overrides panel
 */
export function SystemOverrides(): JSX.Element {
  const policy = usePolicy();
  const updatePolicy = useGameStore((s) => s.updatePolicy);
  const setGameState = useGameStore((s) => s.setGameState);
  const gameState = useGameStore((s) => s.gameState);
  const patrolActive = policy?.patrolActive ?? false;
  const lockdownActive = policy?.lockdownActive ?? false;

  /** Handle bailout: GDP +500 */
  const handleBailout = (): void => {
    if (!gameState) return;
    setGameState({
      ...gameState,
      gdp: gameState.gdp + 500,
    });
    // Log entry would be dispatched via WS in production
  };

  /** Handle lockdown toggle */
  const handleLockdown = (): void => {
    updatePolicy({ lockdownActive: !lockdownActive });
  };

  return (
    <div
      id="system-overrides"
      className="flex-grow p-4 flex flex-col"
      style={{
        background: 'var(--bg-surface-low)',
        border: '1px solid rgba(60,75,54,0.15)',
      }}
    >
      {/* Section title */}
      <div
        className="font-bold phosphor-glow tracking-widest mb-6"
        style={{ fontSize: '0.6875rem', color: 'var(--text-primary)' }}
      >
        SYSTEM_OVERRIDES
      </div>

      {/* PATROL toggle */}
      <button
        id="patrol-toggle-btn"
        type="button"
        onClick={(): void => updatePolicy({ patrolActive: !patrolActive })}
        className="w-full flex items-center justify-between px-6 flicker-hover transition-colors"
        style={{
          height: '4rem',
          background: patrolActive ? 'transparent' : 'var(--bg-surface-highest)',
          border: patrolActive
            ? '1px solid rgba(51,255,51,0.3)'
            : '1px solid rgba(60,75,54,0.15)',
        }}
      >
        <div className="flex flex-col items-start">
          <span className="uppercase" style={{ fontSize: '0.6rem', color: 'var(--text-dim)' }}>
            DEFENSE_STATE
          </span>
          <span
            className="font-bold"
            style={{
              fontSize: '0.75rem',
              color: patrolActive ? 'var(--color-green)' : 'var(--text-dim)',
            }}
          >
            {patrolActive ? 'PATROL_ACTIVE' : 'PATROL_OFFLINE'}
          </span>
        </div>
        <span
          className="material-symbols-outlined"
          style={{
            fontSize: '1.875rem',
            color: patrolActive ? 'var(--color-green)' : 'var(--text-dim)',
            fontVariationSettings: "'FILL' 1",
          }}
        >
          shield
        </span>
      </button>

      {/* BAILOUT + LOCKDOWN grid */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {/* BAILOUT */}
        <button
          id="bailout-btn"
          type="button"
          onClick={handleBailout}
          className="flex flex-col items-center justify-center gap-2 flicker-hover transition-colors"
          style={{
            height: '6rem',
            background: 'var(--color-error-container)',
            border: '2px solid #690005',
          }}
        >
          <span
            className="material-symbols-outlined"
            style={{ fontSize: '1.875rem', color: '#ffdad6' }}
          >
            account_balance
          </span>
          <span
            className="font-bold uppercase"
            style={{ fontSize: '0.7rem', color: '#ffdad6' }}
          >
            BAILOUT
          </span>
        </button>

        {/* LOCKDOWN */}
        <button
          id="lockdown-btn"
          type="button"
          onClick={handleLockdown}
          className="relative flex items-center justify-center flicker-hover overflow-hidden"
          style={{
            height: '6rem',
            background: 'repeating-linear-gradient(45deg, #fdaf00 0px, #fdaf00 10px, #131313 10px, #131313 20px)',
            border: '2px solid #000000',
          }}
        >
          <div
            className="flex flex-col items-center justify-center gap-1 px-3 py-1"
            style={{ background: 'rgba(0,0,0,0.9)' }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: '1.875rem', color: '#fdaf00' }}
            >
              lock
            </span>
            <span
              className={`font-bold uppercase ${lockdownActive ? 'animate-pulse' : ''}`}
              style={{ fontSize: '0.7rem', color: '#fdaf00' }}
            >
              {lockdownActive ? 'LOCKDOWN ACTIVE' : 'LOCKDOWN'}
            </span>
          </div>
        </button>
      </div>

      {/* Hardware status dots */}
      <div className="mt-8 flex justify-center gap-2" style={{ opacity: 0.3 }}>
        <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-green)' }} />
        <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-green)' }} />
        <div
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ background: 'var(--color-error-container)' }}
        />
      </div>
    </div>
  );
}
