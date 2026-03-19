/**
 * Hook for consuming game state from the Zustand store.
 * Provides selector-based access to avoid unnecessary re-renders.
 * @module hooks/useGameState
 */

import { useGameStore } from '../stores/gameStore';
import type { GameState, PlayerPolicy, Agent, MarketPrice } from '@byzantine-market/shared/src/types';
import type { ConnectionStatus } from '../types';

/** Full game state (nullable) */
export function useGameState(): GameState | null {
  return useGameStore((s) => s.gameState);
}

/** Current agents list */
export function useAgents(): Agent[] {
  return useGameStore((s) => s.gameState?.agents ?? []);
}

/** Current market prices */
export function useMarketPrices(): MarketPrice[] {
  return useGameStore((s) => s.gameState?.prices ?? []);
}

/** Current player policy */
export function usePolicy(): PlayerPolicy | null {
  return useGameStore((s) => s.gameState?.policy ?? null);
}

/** GDP value */
export function useGDP(): number {
  return useGameStore((s) => s.gameState?.gdp ?? 0);
}

/** Revolt pressure (0–100) */
export function useRevoltPressure(): number {
  return useGameStore((s) => s.gameState?.revoltPressure ?? 0);
}

/** Current tick */
export function useTick(): number {
  return useGameStore((s) => s.gameState?.tick ?? 0);
}

/** Game status */
export function useGameStatus(): GameState['status'] | null {
  return useGameStore((s) => s.gameState?.status ?? null);
}

/** WebSocket connection status */
export function useConnectionStatus(): ConnectionStatus {
  return useGameStore((s) => s.connectionStatus);
}
