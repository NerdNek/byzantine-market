/**
 * Client-side type definitions.
 * Re-exports shared types and defines client-specific types.
 * @module types
 */

export type {
  ResourceType,
  AgentBehavior,
  Position,
  Agent,
  ResourceNode,
  MarketPrice,
  PlayerPolicy,
  GameState,
  LogEvent,
  ScenarioClassification,
  Scenario,
  WsMessageType,
} from '@byzantine-market/shared/src/types';

/** WebSocket connection status */
export type ConnectionStatus = 'CONNECTING' | 'CONNECTED' | 'DISCONNECTED' | 'ERROR';
