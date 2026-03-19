/**
 * Shared types used across client and server.
 * @module @byzantine-market/shared/types
 */

/** Resource types available in the game world */
export type ResourceType = 'WOOD' | 'IRON' | 'DATA';

/** Agent behavioral states */
export type AgentBehavior = 'COMPLIANT' | 'HOARDING' | 'EVADING' | 'BLACK_MARKET';

/** Game simulation states */
export type GamePhase = 'IDLE' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'REVOLT';

/** Severity levels for intel feed events */
export type IntelSeverity = 'INFO' | 'WARNING' | 'CRITICAL' | 'EMERGENCY';

/** Coordinates on the sector map grid */
export interface GridPosition {
  readonly x: number;
  readonly y: number;
}

/** Resource quantities held by an agent or in a sector */
export interface ResourceBundle {
  readonly wood: number;
  readonly iron: number;
  readonly data: number;
}

/** An autonomous RL agent in the simulation */
export interface AgentState {
  readonly id: string;
  readonly position: GridPosition;
  readonly resources: ResourceBundle;
  readonly energy: number;
  readonly behavior: AgentBehavior;
  readonly taxCompliance: number;
  readonly wealth: number;
}

/** Market prices for each resource */
export interface MarketPrices {
  readonly wood: number;
  readonly iron: number;
  readonly data: number;
}

/** Player-controlled economic levers */
export interface EconomicControls {
  readonly taxRate: number;
  readonly interestRate: number;
  readonly woodScarcity: number;
  readonly ironScarcity: number;
  readonly dataScarcity: number;
}

/** A single intel event entry */
export interface IntelEvent {
  readonly id: string;
  readonly timestamp: number;
  readonly severity: IntelSeverity;
  readonly message: string;
  readonly agentId?: string;
  readonly sector?: GridPosition;
}

/** Full game state snapshot sent via WebSocket */
export interface GameStateSnapshot {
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
}

/** Scenario configuration for mission briefings */
export interface ScenarioConfig {
  readonly id: string;
  readonly codename: string;
  readonly classification: 'CLASSIFIED' | 'TOP_SECRET' | 'EYES_ONLY';
  readonly briefing: string;
  readonly objectives: readonly string[];
  readonly difficulty: number;
  readonly gdpTarget: number;
  readonly initialAgentCount: number;
  readonly initialControls: EconomicControls;
}

/** WebSocket message types */
export type WSMessageType =
  | 'STATE_UPDATE'
  | 'CONTROL_CHANGE'
  | 'SCENARIO_START'
  | 'SCENARIO_END'
  | 'EMERGENCY_LOCKDOWN'
  | 'BAILOUT'
  | 'AGENT_ALERT';

/** WebSocket message envelope */
export interface WSMessage<T = unknown> {
  readonly type: WSMessageType;
  readonly payload: T;
  readonly timestamp: number;
}
