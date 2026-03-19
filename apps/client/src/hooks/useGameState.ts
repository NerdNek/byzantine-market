/**
 * Hook for consuming game state from the Zustand store.
 * Provides selector-based access to avoid unnecessary re-renders.
 * @module hooks/useGameState
 */

import { useGameStore } from '../stores/gameStore';
import type {
  GamePhase,
  AgentState,
  MarketPrices,
  EconomicControls,
  IntelEvent,
} from '../types';
import type { ConnectionStatus } from '../types';

/** Game state selectors for optimized re-renders */
export function useGamePhase(): GamePhase {
  return useGameStore((state) => state.phase);
}

export function useAgents(): readonly AgentState[] {
  return useGameStore((state) => state.agents);
}

export function useMarketPrices(): MarketPrices {
  return useGameStore((state) => state.marketPrices);
}

export function useControls(): EconomicControls {
  return useGameStore((state) => state.controls);
}

export function useGDP(): { gdp: number; gdpTarget: number } {
  return useGameStore((state) => ({
    gdp: state.gdp,
    gdpTarget: state.gdpTarget,
  }));
}

export function useRevoltPressure(): number {
  return useGameStore((state) => state.revoltPressure);
}

export function useTreasury(): number {
  return useGameStore((state) => state.treasury);
}

export function useEvents(): readonly IntelEvent[] {
  return useGameStore((state) => state.events);
}

export function useConnectionStatus(): ConnectionStatus {
  return useGameStore((state) => state.connectionStatus);
}

export function useTick(): number {
  return useGameStore((state) => state.tick);
}
