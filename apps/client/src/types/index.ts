/**
 * Client-side type definitions.
 * Re-exports shared types and defines client-specific types.
 * @module types
 */

export type {
  ResourceType,
  AgentBehavior,
  GamePhase,
  IntelSeverity,
  GridPosition,
  ResourceBundle,
  AgentState,
  MarketPrices,
  EconomicControls,
  IntelEvent,
  GameStateSnapshot,
  ScenarioConfig,
  WSMessageType,
  WSMessage,
} from '@byzantine-market/shared/src/types';

/** WebSocket connection status */
export type ConnectionStatus = 'CONNECTING' | 'CONNECTED' | 'DISCONNECTED' | 'ERROR';

/** Navigation item shape */
export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly icon: string;
}

/** Slider control props */
export interface SliderConfig {
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly label: string;
}

/** Override button variant */
export type OverrideVariant = 'green' | 'amber' | 'error' | 'dim';

/** Override button config */
export interface OverrideConfig {
  readonly id: string;
  readonly label: string;
  readonly variant: OverrideVariant;
}
