/**
 * useGameState — single hook for components to access game state and actions.
 * Combines store reads + socket lifecycle. Components should import ONLY this hook.
 * @module hooks/useGameState
 */

import { useMemo } from 'react';
import { useGameStore, selectRevoltColor, selectGdpPercent, selectStatusLabel, selectAgentCounts } from '../stores/gameStore';
import { useSocket } from './useSocket';
import type { GameState, PlayerPolicy, LogEvent, Scenario, AgentBehavior } from '@byzantine-market/shared/src/types';
import type { ConnectionStatus, SpeedMultiplier } from '../stores/gameStore';

/** Actions exposed to components */
interface GameActions {
  readonly setPolicy: (patch: Partial<PlayerPolicy>) => void;
  readonly bailout: () => void;
  readonly setSelectedScenario: (scenario: Scenario | null) => void;
  readonly reset: () => void;
  readonly setSpeed: (speed: SpeedMultiplier) => void;
}

/** Return type of useGameState */
interface UseGameStateReturn {
  readonly gameState: GameState | null;
  readonly localPolicy: PlayerPolicy;
  readonly connectionStatus: ConnectionStatus;
  readonly logs: LogEvent[];
  readonly selectedScenario: Scenario | null;
  readonly speedMultiplier: SpeedMultiplier;
  readonly actions: GameActions;
  /** Derived selectors */
  readonly revoltColor: '#33FF33' | '#fdaf00' | '#690005';
  readonly gdpPercent: number;
  readonly statusLabel: string;
  readonly agentCounts: Record<AgentBehavior, number>;
  readonly totalAgents: number;
}

/**
 * Primary hook for game state. Components should use this exclusively.
 * @returns Full game state, derived selectors, and actions
 */
export function useGameState(): UseGameStateReturn {
  // Ensure socket lifecycle is active
  useSocket();

  const gameState = useGameStore((s) => s.gameState);
  const localPolicy = useGameStore((s) => s.localPolicy);
  const connectionStatus = useGameStore((s) => s.connectionStatus);
  const logs = useGameStore((s) => s.logEvents);
  const selectedScenario = useGameStore((s) => s.selectedScenario);
  const speedMultiplier = useGameStore((s) => s.speedMultiplier);

  const setPolicy = useGameStore((s) => s.setPolicy);
  const bailout = useGameStore((s) => s.bailout);
  const setSelectedScenario = useGameStore((s) => s.setSelectedScenario);
  const reset = useGameStore((s) => s.reset);
  const setSpeed = useGameStore((s) => s.setSpeed);

  const revoltPressure = gameState?.revoltPressure ?? 0;
  const gdp = gameState?.gdp ?? 0;
  const agents = gameState?.agents ?? [];

  const revoltColor = selectRevoltColor(revoltPressure);
  const gdpPercent = selectGdpPercent(gdp);
  const statusLabel = selectStatusLabel(gameState);
  const agentCounts = useMemo(() => selectAgentCounts(agents), [agents]);
  const totalAgents = useMemo(
    () => agentCounts.harvester + agentCounts.trader + agentCounts.hoarder + agentCounts.smuggler,
    [agentCounts],
  );

  const actions: GameActions = useMemo(
    () => ({ setPolicy, bailout, setSelectedScenario, reset, setSpeed }),
    [setPolicy, bailout, setSelectedScenario, reset, setSpeed],
  );

  return {
    gameState,
    localPolicy,
    connectionStatus,
    logs,
    selectedScenario,
    speedMultiplier,
    actions,
    revoltColor,
    gdpPercent,
    statusLabel,
    agentCounts,
    totalAgents,
  };
}

/* ── Granular selector hooks for components that need only one value ── */

export function usePolicy(): PlayerPolicy {
  return useGameStore((s) => s.localPolicy);
}

export function useRevoltPressure(): number {
  return useGameStore((s) => s.gameState?.revoltPressure ?? 0);
}

export function useTick(): number {
  return useGameStore((s) => s.gameState?.tick ?? 0);
}

export function useAgents(): GameState['agents'] {
  return useGameStore((s) => s.gameState?.agents ?? []);
}

export function useMarketPrices(): GameState['prices'] {
  return useGameStore((s) => s.gameState?.prices ?? []);
}

export function useGameStatus(): GameState['status'] | null {
  return useGameStore((s) => s.gameState?.status ?? null);
}

export function useConnectionStatus(): ConnectionStatus {
  return useGameStore((s) => s.connectionStatus);
}
