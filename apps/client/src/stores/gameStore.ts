/**
 * Zustand game store with immer middleware.
 * Central state for game data, local policy, logs, and UI state.
 * @module stores/gameStore
 */

import { create } from 'zustand';
import type { GameState, PlayerPolicy, LogEvent, Scenario, AgentBehavior } from '@byzantine-market/shared/src/types';
import { GDP_WIN_TARGET, TAX } from '@byzantine-market/shared/src/constants';

/** Connection status type */
export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

/** Speed multiplier options */
export type SpeedMultiplier = 1 | 2 | 5;

/** Max log entries to keep */
const MAX_LOG_ENTRIES = 50;

/** Default player policy */
const DEFAULT_POLICY: PlayerPolicy = {
  taxRate: TAX.NOMINAL,
  interestRate: 2.5,
  scarcity: 0,
  patrolActive: false,
  lockdownActive: false,
};

/** Store state shape */
interface GameStoreState {
  /** Server game state snapshot */
  readonly gameState: GameState | null;
  /** WebSocket connection status */
  readonly connectionStatus: ConnectionStatus;
  /** Log events — newest first, capped at 50 */
  readonly logEvents: LogEvent[];
  /** Local optimistic policy (shown instantly before server ack) */
  readonly localPolicy: PlayerPolicy;
  /** Currently selected scenario in UI */
  readonly selectedScenario: Scenario | null;
  /** Simulation speed multiplier */
  readonly speedMultiplier: SpeedMultiplier;
}

/** Store actions */
interface GameStoreActions {
  /** Apply a state_update from the server */
  applyStateUpdate: (state: GameState) => void;
  /** Prepend a log event */
  appendLog: (event: LogEvent) => void;
  /** Optimistically update policy */
  setPolicy: (patch: Partial<PlayerPolicy>) => void;
  /** Set WebSocket connection status */
  setConnectionStatus: (status: ConnectionStatus) => void;
  /** Select a scenario for the UI */
  setSelectedScenario: (scenario: Scenario | null) => void;
  /** Set speed multiplier */
  setSpeed: (speed: SpeedMultiplier) => void;
  /** Trigger bailout: log + WS message */
  bailout: () => void;
  /** Reset store to defaults */
  reset: () => void;
}

/** Initial state */
const INITIAL_STATE: GameStoreState = {
  gameState: null,
  connectionStatus: 'disconnected',
  logEvents: [],
  localPolicy: DEFAULT_POLICY,
  selectedScenario: null,
  speedMultiplier: 1,
};

/**
 * Zustand game store for immutable updates.
 */
export const useGameStore = create<GameStoreState & GameStoreActions>()((set) => ({
  ...INITIAL_STATE,

  applyStateUpdate: (state: GameState): void => {
    set({
      gameState: state,
      localPolicy: { ...state.policy },
    });
  },

  appendLog: (event: LogEvent): void => {
    set((prev) => ({
      logEvents: [event, ...prev.logEvents].slice(0, MAX_LOG_ENTRIES),
    }));
  },

  setPolicy: (patch: Partial<PlayerPolicy>): void => {
    set((prev) => ({
      localPolicy: { ...prev.localPolicy, ...patch },
    }));
  },

  setConnectionStatus: (status: ConnectionStatus): void => {
    set({ connectionStatus: status });
  },

  setSelectedScenario: (scenario: Scenario | null): void => {
    set({ selectedScenario: scenario });
  },

  setSpeed: (speed: SpeedMultiplier): void => {
    set({ speedMultiplier: speed });
  },

  bailout: (): void => {
    set((prev) => ({
      gameState: prev.gameState
        ? { ...prev.gameState, gdp: prev.gameState.gdp + 500 }
        : null,
      logEvents: [
        {
          tick: prev.gameState?.tick ?? 0,
          message: 'EMERGENCY BAILOUT: +₿500 GDP',
          severity: 'warn' as const,
        },
        ...prev.logEvents,
      ].slice(0, MAX_LOG_ENTRIES),
    }));
  },

  reset: (): void => {
    set({ ...INITIAL_STATE, logEvents: [] });
  },
}));

/* ── Memoized Selectors ──────────────────────────────────────── */

/** Revolt color based on pressure threshold */
export function selectRevoltColor(revoltPressure: number): '#33FF33' | '#fdaf00' | '#690005' {
  if (revoltPressure > 60) return '#690005';
  if (revoltPressure >= 30) return '#fdaf00';
  return '#33FF33';
}

/** GDP as percentage of win target, capped at 100 */
export function selectGdpPercent(gdp: number): number {
  return Math.min((gdp / GDP_WIN_TARGET) * 100, 100);
}

/** Status label based on game state */
export function selectStatusLabel(gameState: GameState | null): string {
  if (!gameState) return 'OFFLINE';
  if (gameState.status === 'won') return 'YOU WIN';
  if (gameState.status === 'lost') return 'REVOLUTION IMMINENT';
  if (gameState.revoltPressure > 60) return 'REVOLUTION IMMINENT';
  if (gameState.revoltPressure >= 30) return 'UNREST';
  return 'STABLE';
}

/** Agent counts by behavior type */
export function selectAgentCounts(agents: readonly { type: AgentBehavior }[]): Record<AgentBehavior, number> {
  const counts: Record<AgentBehavior, number> = {
    harvester: 0,
    trader: 0,
    hoarder: 0,
    smuggler: 0,
  };
  for (const a of agents) {
    counts[a.type] += 1;
  }
  return counts;
}
