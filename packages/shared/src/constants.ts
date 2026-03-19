/**
 * Shared constants used across client and server.
 * @module @byzantine-market/shared/constants
 */

import type { Position, Scenario } from './types';

/** Sector grid dimensions and tile size */
export const GRID = {
  COLS: 24,
  ROWS: 18,
  TILE_SIZE: 18,
} as const;

/** GDP target to win the game */
export const GDP_WIN_TARGET = 10000;

/** Revolt pressure threshold — game over when reached */
export const REVOLT_LOSE_THRESHOLD = 100;

/** Maximum number of agents in a simulation */
export const MAX_AGENTS = 200;

/** Simulation tick interval in milliseconds */
export const SIM_TICK_MS = 100;

/** Broadcast state every N ticks (not every tick) */
export const BROADCAST_EVERY_N_TICKS = 5;

/** Tax rate configuration and behavioral thresholds */
export const TAX = {
  MIN: 0,
  MAX: 100,
  BLACK_MARKET_THRESHOLD: 35,
  SMUGGLER_SPAWN_THRESHOLD: 28,
  NOMINAL: 15,
  CRITICAL: 80,
} as const;

/** Interest rate configuration */
export const INTEREST = {
  MIN: 0,
  MAX: 200,
  TARGET: 2.5,
  HYPER: 15.0,
} as const;

/** Resource scarcity level labels (3 stops) */
export const SCARCITY_LABELS = ['PLENTY', 'SCARCE', 'DEPLETED'] as const;

/** Pre-placed resource node positions on the 24×18 grid */
export const RESOURCE_NODES: readonly Position[] = [
  { x: 3, y: 2 },
  { x: 8, y: 4 },
  { x: 15, y: 1 },
  { x: 20, y: 3 },
  { x: 5, y: 9 },
  { x: 12, y: 8 },
  { x: 18, y: 10 },
  { x: 2, y: 14 },
  { x: 10, y: 15 },
  { x: 21, y: 16 },
] as const;

/** Q-learning hyperparameters */
export const Q_LEARNING = {
  ALPHA: 0.1,
  GAMMA: 0.9,
  EPSILON_START: 0.3,
  EPSILON_MIN: 0.05,
  EPSILON_DECAY: 0.995,
} as const;

/** Agent power (energy) configuration */
export const POWER = {
  COST_PER_TICK: 0.01,
  START: 1.0,
  DEATH_THRESHOLD: 0,
} as const;

/** Pre-defined game scenarios */
export const SCENARIOS: readonly Scenario[] = [
  {
    id: 'laissez_faire',
    fileId: '87-LF',
    classification: 'STABLE',
    name: 'LAISSEZ-FAIRE',
    description: 'UNREGULATED SPECULATION IN OPEN MARKETS. AGENTS TRADE FREELY WITH MINIMAL TAXATION. EXPECT RAPID GDP GROWTH BUT WATCH FOR HOARDING BEHAVIOR.',
    initialPolicy: {
      taxRate: 5,
      interestRate: 2.0,
      scarcity: 0,
      patrolActive: false,
      lockdownActive: false,
    },
  },
  {
    id: 'stagflation',
    fileId: '87-STG',
    classification: 'CRITICAL',
    name: 'STAGFLATION',
    description: 'CURRENCY DEVALUATION HAS TRIGGERED MARKET PARALYSIS. HIGH INTEREST RATES STIFLE TRADE. REVOLT PRESSURE STARTS ELEVATED. STABILIZE BEFORE COLLAPSE.',
    initialPolicy: {
      taxRate: 40,
      interestRate: 12.0,
      scarcity: 2,
      patrolActive: true,
      lockdownActive: false,
    },
  },
  {
    id: 'gilded_market',
    fileId: '87-GGM',
    classification: 'LOCKED',
    name: 'THE GILDED MARKET',
    description: 'UPPER SECTOR DOMINANCE HAS CREATED AN OLIGOPOLY. SMUGGLERS CONTROL 40% OF TRADE ROUTES. BREAK THE CARTEL WITHOUT TRIGGERING FULL REVOLT.',
    initialPolicy: {
      taxRate: 25,
      interestRate: 5.0,
      scarcity: 1,
      patrolActive: true,
      lockdownActive: false,
    },
  },
] as const;
