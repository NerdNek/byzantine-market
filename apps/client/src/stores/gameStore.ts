/**
 * Zustand store for Byzantine Market game state.
 * @module stores/gameStore
 */

import { create } from 'zustand';
import type { GameState, PlayerPolicy } from '@byzantine-market/shared/src/types';
import type { ConnectionStatus } from '../types';

/** Store state shape */
interface GameStoreState {
  readonly gameState: GameState | null;
  readonly connectionStatus: ConnectionStatus;
  readonly selectedScenarioId: string | null;
}

/** Store actions */
interface GameStoreActions {
  /** Apply a full game state snapshot from the server */
  setGameState: (state: GameState) => void;
  /** Update player policy */
  updatePolicy: (policy: Partial<PlayerPolicy>) => void;
  /** Set WebSocket connection status */
  setConnectionStatus: (status: ConnectionStatus) => void;
  /** Select a scenario by ID */
  selectScenario: (id: string | null) => void;
  /** Reset the store */
  reset: () => void;
}

/** Initial state */
const INITIAL_STATE: GameStoreState = {
  gameState: null,
  connectionStatus: 'DISCONNECTED',
  selectedScenarioId: null,
};

/**
 * Zustand game state store.
 */
export const useGameStore = create<GameStoreState & GameStoreActions>()((set) => ({
  ...INITIAL_STATE,

  setGameState: (gameState: GameState): void => set({ gameState }),

  updatePolicy: (policyUpdate: Partial<PlayerPolicy>): void =>
    set((state) => {
      if (!state.gameState) return state;
      return {
        gameState: {
          ...state.gameState,
          policy: { ...state.gameState.policy, ...policyUpdate },
        },
      };
    }),

  setConnectionStatus: (connectionStatus: ConnectionStatus): void =>
    set({ connectionStatus }),

  selectScenario: (selectedScenarioId: string | null): void =>
    set({ selectedScenarioId }),

  reset: (): void => set(INITIAL_STATE),
}));
