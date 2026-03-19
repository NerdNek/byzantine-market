/**
 * LiveIntelFeed — scrolling log of game events with severity coloring.
 * Entries prepend from top with fadeSlideIn animation, capped at 20 visible.
 * Includes a cosmetic command input bar.
 * @module components/intel/LiveIntelFeed
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import type { LogEvent } from '@byzantine-market/shared/src/types';
import { useTick } from '../../hooks/useGameState';

/** Maximum visible log entries */
const MAX_ENTRIES = 20;

/** Severity color mapping */
const SEVERITY_COLOR: Record<LogEvent['severity'], string> = {
  good: '#33FF33',
  warn: 'var(--color-amber)',
  danger: 'var(--color-error-text)',
  info: '#33FF33',
};

/** Severity classes for glow */
const SEVERITY_GLOW: Record<LogEvent['severity'], boolean> = {
  good: true,
  warn: true,
  danger: true,
  info: false,
};

/** Opacity decay for older entries */
const OPACITY_LEVELS = [1, 1, 1, 1, 1, 0.9, 0.9, 0.8, 0.8, 0.7, 0.7, 0.6, 0.6, 0.5, 0.5, 0.4, 0.4, 0.3, 0.3, 0.3] as const;

/** Demo log messages for visual population */
const DEMO_MESSAGES: readonly { message: string; severity: LogEvent['severity'] }[] = [
  { message: 'AGENT_POOL initialized — 0 units deployed', severity: 'info' },
  { message: 'RESOURCE_SCAN complete — 10 nodes mapped', severity: 'good' },
  { message: 'MARKET_ENGINE online — baseline prices set', severity: 'info' },
  { message: 'TAX_COLLECTOR sync — monitoring active', severity: 'info' },
  { message: 'PATROL_VECTOR calibration complete', severity: 'good' },
];

interface FeedEntry {
  readonly id: number;
  readonly tick: number;
  readonly message: string;
  readonly severity: LogEvent['severity'];
}

/**
 * Live intel feed with log entries and command input bar.
 * @returns Intel feed panel
 */
export function LiveIntelFeed(): JSX.Element {
  const tick = useTick();
  const [entries, setEntries] = useState<FeedEntry[]>(() =>
    DEMO_MESSAGES.map((msg, i) => ({
      id: i,
      tick: 0,
      message: msg.message,
      severity: msg.severity,
    })),
  );
  const [command, setCommand] = useState('');
  const idCounter = useRef(DEMO_MESSAGES.length);

  /** Add a new entry at the top */
  const addEntry = useCallback(
    (message: string, severity: LogEvent['severity']): void => {
      idCounter.current += 1;
      setEntries((prev) => [
        { id: idCounter.current, tick, message, severity },
        ...prev.slice(0, MAX_ENTRIES - 1),
      ]);
    },
    [tick],
  );

  /** Handle command submission */
  const handleCommand = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>): void => {
      if (e.key !== 'Enter' || command.trim() === '') return;
      addEntry(`SYSTEM_LOG: ${command.trim()}`, 'info');
      setCommand('');
    },
    [command, addEntry],
  );

  // Periodic demo events
  useEffect(() => {
    const interval = setInterval(() => {
      const demoPool: { message: string; severity: LogEvent['severity'] }[] = [
        { message: 'HEARTBEAT — all systems nominal', severity: 'info' },
        { message: 'AGENT_SPAWN: harvester unit allocated', severity: 'good' },
        { message: 'TAX_EVASION detected — sector 4B', severity: 'warn' },
        { message: 'RESOURCE_DEPLETION warning — node 7', severity: 'warn' },
        { message: 'BLACK_MARKET signal intercepted', severity: 'danger' },
        { message: 'TRADE_VOLUME spike — +340% in iron', severity: 'good' },
      ];
      const pick = demoPool[Math.floor(Math.random() * demoPool.length)]!;
      addEntry(pick.message, pick.severity);
    }, 4000);
    return (): void => clearInterval(interval);
  }, [addEntry]);

  return (
    <div
      id="live-intel-feed"
      className="flex flex-col h-full"
      style={{
        background: 'var(--bg-surface-low)',
        border: '1px solid rgba(60,75,54,0.15)',
        padding: '0.25rem',
      }}
    >
      {/* Feed header bar */}
      <div
        className="flex items-center justify-between px-3 py-1"
        style={{ background: 'var(--bg-surface-high)' }}
      >
        <span
          className="font-bold phosphor-glow tracking-widest"
          style={{ fontSize: '0.6875rem', color: 'var(--color-green)' }}
        >
          {'>> LIVE_INTEL_FEED'}
        </span>
        <span style={{ fontSize: '0.5rem', color: 'var(--text-dim)' }}>
          AUTO_REFRESH: 200MS
        </span>
      </div>

      {/* Feed body */}
      <div
        className="flex-grow overflow-hidden p-4"
        style={{ background: 'var(--bg-deepest)' }}
      >
        {entries.map((entry, index) => {
          const opacity = index < OPACITY_LEVELS.length ? OPACITY_LEVELS[index] : 0.3;
          return (
            <div
              key={entry.id}
              className="flex gap-4 font-mono leading-tight feed-entry-enter"
              style={{
                fontSize: '0.75rem',
                opacity,
                marginBottom: '0.375rem',
              }}
            >
              {/* Timestamp */}
              <span className="shrink-0" style={{ color: 'var(--text-dim)', minWidth: '5.5rem' }}>
                [TICK_{String(entry.tick).padStart(3, '0')}]
              </span>
              {/* Message */}
              <span
                className={SEVERITY_GLOW[entry.severity] ? 'phosphor-glow' : ''}
                style={{ color: SEVERITY_COLOR[entry.severity] }}
              >
                {entry.message}
              </span>
            </div>
          );
        })}
      </div>

      {/* Command input bar */}
      <div
        className="mt-auto flex items-center gap-2 p-2"
        style={{ borderTop: '1px solid rgba(60,75,54,0.15)' }}
      >
        <span
          className="animate-pulse font-mono font-bold"
          style={{ color: 'var(--color-green)', fontSize: '0.875rem' }}
        >
          █
        </span>
        <input
          type="text"
          value={command}
          onChange={(e): void => setCommand(e.target.value.toUpperCase())}
          onKeyDown={handleCommand}
          className="flex-1 bg-transparent border-none outline-none uppercase font-mono"
          style={{
            fontSize: '0.6875rem',
            color: 'var(--color-green)',
          }}
          placeholder="ENTER COMMAND..."
        />
      </div>
    </div>
  );
}
