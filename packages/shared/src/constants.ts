/**
 * Shared constants used across client and server.
 * @module @byzantine-market/shared/constants
 */

/** Game simulation tick rate in milliseconds */
export const TICK_RATE_MS = 100;

/** Maximum number of agents in a simulation */
export const MAX_AGENTS = 200;

/** Default grid dimensions for the sector map */
export const GRID_WIDTH = 40;
export const GRID_HEIGHT = 40;

/** Default GDP target to win the game */
export const DEFAULT_GDP_TARGET = 10000;

/** Revolt pressure threshold — game over at 100% */
export const REVOLT_THRESHOLD = 100;

/** Economic control ranges */
export const TAX_RATE_MIN = 0;
export const TAX_RATE_MAX = 100;
export const TAX_RATE_DEFAULT = 15;

export const INTEREST_RATE_MIN = 0;
export const INTEREST_RATE_MAX = 50;
export const INTEREST_RATE_DEFAULT = 5;

export const SCARCITY_MIN = 0;
export const SCARCITY_MAX = 100;
export const SCARCITY_DEFAULT = 50;

/** Agent energy constants */
export const AGENT_MAX_ENERGY = 100;
export const AGENT_ENERGY_COST_PER_TICK = 1;
export const AGENT_ENERGY_COST_TRADE = 5;

/** Q-learning hyperparameters */
export const Q_LEARNING_RATE = 0.1;
export const Q_DISCOUNT_FACTOR = 0.95;
export const Q_EXPLORATION_RATE = 0.15;

/** Resource base values */
export const BASE_PRICE_WOOD = 10;
export const BASE_PRICE_IRON = 25;
export const BASE_PRICE_DATA = 50;

/** WebSocket config */
export const WS_RECONNECT_DELAY_MS = 2000;
export const WS_MAX_RECONNECT_ATTEMPTS = 10;

/** Server defaults */
export const DEFAULT_PORT = 3001;
export const DEFAULT_REDIS_URL = 'redis://localhost:6379';
