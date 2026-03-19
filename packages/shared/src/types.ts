/**
 * Shared types used across client and server.
 * @module @byzantine-market/shared/types
 */

/** Resource types available in the game world */
export type ResourceType = 'wood' | 'iron' | 'data';

/** Agent behavioral archetypes driven by Q-learning */
export type AgentBehavior = 'harvester' | 'trader' | 'hoarder' | 'smuggler';

/** 2D position on the sector grid */
export interface Position {
  readonly x: number;
  readonly y: number;
}

/** An autonomous RL agent in the simulation */
export interface Agent {
  readonly id: string;
  readonly type: AgentBehavior;
  readonly position: Position;
  readonly target: Position;
  readonly power: number;
  readonly inventory: Record<ResourceType, number>;
  readonly qTableKey: string;
  readonly ticksAlive: number;
}

/** A harvestable resource node on the grid */
export interface ResourceNode {
  readonly id: string;
  readonly position: Position;
  readonly type: ResourceType;
  readonly depleted: boolean;
}

/** Market price snapshot for a single resource */
export interface MarketPrice {
  readonly resource: ResourceType;
  readonly price: number;
  readonly volume: number;
  readonly tick: number;
}

/** Player-controlled economic policy levers */
export interface PlayerPolicy {
  readonly taxRate: number;
  readonly interestRate: number;
  readonly scarcity: number;
  readonly patrolActive: boolean;
  readonly lockdownActive: boolean;
}

/** Full game state snapshot */
export interface GameState {
  readonly tick: number;
  readonly gdp: number;
  readonly revoltPressure: number;
  readonly agents: Agent[];
  readonly prices: MarketPrice[];
  readonly blackMarketActive: boolean;
  readonly blackMarketZone: Position | null;
  readonly policy: PlayerPolicy;
  readonly status: 'playing' | 'won' | 'lost';
}

/** A single event in the intel feed log */
export interface LogEvent {
  readonly tick: number;
  readonly message: string;
  readonly severity: 'info' | 'warn' | 'danger' | 'good';
}

/** Scenario classification levels */
export type ScenarioClassification = 'STABLE' | 'CRITICAL' | 'LOCKED';

/** Scenario configuration for mission briefings */
export interface Scenario {
  readonly id: string;
  readonly name: string;
  readonly fileId: string;
  readonly classification: ScenarioClassification;
  readonly description: string;
  readonly initialPolicy: PlayerPolicy;
}

/** Discriminated union for WebSocket messages */
export type WsMessageType =
  | { readonly type: 'state_update'; readonly payload: GameState }
  | { readonly type: 'policy_update'; readonly payload: PlayerPolicy }
  | { readonly type: 'log_event'; readonly payload: LogEvent }
  | { readonly type: 'game_over'; readonly payload: { readonly status: 'won' | 'lost'; readonly finalGdp: number } };
