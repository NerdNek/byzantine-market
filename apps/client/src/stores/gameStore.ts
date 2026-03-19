/**
 * Zustand store for Byzantine Market game state.
 * Central state management for market data, agents, and controls.
 * @module stores/gameStore
 */

import { create } from 'zustand';
import type {
  GamePhase,
  AgentState,
  MarketPrices,
  EconomicControls,
  IntelEvent,
  GameStateSnapshot,
} from '../types';
import type { ConnectionStatus } from '../types';

/** Shape of the game store state */
interface GameStoreState {
  readonly tick: number;
  readonly phase: GamePhase;
  readonly agents: readonly AgentState[];
  readonly marketPrices: MarketPrices;
  readonly controls: EconomicControls;
  readonly gdp: number;
  readonly gdpTarget: number;
  readonly revoltPressure: number;
  readonly treasury: number;
  readonly events: readonly IntelEvent[];
  readonly connectionStatus: ConnectionStatus;
  readonly selectedScenarioId: string | null;
}

/** Shape of the game store actions */
interface GameStoreActions {
  /** Apply a full state snapshot from the server */
  applySnapshot: (snapshot: GameStateSnapshot) => void;
  /** Update a single economic control */
  updateControl: <K extends keyof EconomicControls>(
    key: K,
    value: EconomicControls[K],
  ) => void;
  /** Set WebSocket connection status */
  setConnectionStatus: (status: ConnectionStatus) => void;
  /** Add an intel event to the feed */
  addEvent: (event: IntelEvent) => void;
  /** Select a scenario by ID */
  selectScenario: (id: string | null) => void;
  /** Reset the store to initial state */
  reset: () => void;
}

/** Initial state values */
const INITIAL_STATE: GameStoreState = {
  tick: 0,
  phase: 'IDLE',
  agents: [],
  marketPrices: { wood: 10, iron: 25, data: 50 },
  controls: {
    taxRate: 15,
    interestRate: 5,
    woodScarcity: 50,
    ironScarcity: 50,
    dataScarcity: 50,
  },
  gdp: 0,
  gdpTarget: 10000,
  revoltPressure: 0,
  treasury: 0,
  events: [],
  connectionStatus: 'DISCONNECTED',
  selectedScenarioId: null,
};

/** Maximum events to keep in the intel feed */
const MAX_EVENTS = 200;

/**
 * Create the game state store with Zustand.
 * All game state flows through this store.
 */
export const useGameStore = create<GameStoreState & GameStoreActions>()((set) => ({
  ...INITIAL_STATE,

  applySnapshot: (snapshot: GameStateSnapshot): void =>
    set({
      tick: snapshot.tick,
      phase: snapshot.phase,
      agents: snapshot.agents,
      marketPrices: snapshot.marketPrices,
      controls: snapshot.controls,
      gdp: snapshot.gdp,
      gdpTarget: snapshot.gdpTarget,
      revoltPressure: snapshot.revoltPressure,
      treasury: snapshot.treasury,
      events: snapshot.events,
    }),

  updateControl: <K extends keyof EconomicControls>(
    key: K,
    value: EconomicControls[K],
  ): void =>
    set((state) => ({
      controls: { ...state.controls, [key]: value },
    })),

  setConnectionStatus: (status: ConnectionStatus): void =>
    set({ connectionStatus: status }),

  addEvent: (event: IntelEvent): void =>
    set((state) => ({
      events: [event, ...state.events].slice(0, MAX_EVENTS),
    })),

  selectScenario: (id: string | null): void =>
    set({ selectedScenarioId: id }),

  reset: (): void => set(INITIAL_STATE),
}));
