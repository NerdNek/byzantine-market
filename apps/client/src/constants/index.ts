/**
 * Client-side constants for the Byzantine Market UI.
 * @module constants
 */

export { GRID, GDP_WIN_TARGET, REVOLT_LOSE_THRESHOLD, MAX_AGENTS, TAX, INTEREST, SCARCITY_LABELS, SCENARIOS } from '@byzantine-market/shared/src/constants';

/** Navigation route paths */
export const ROUTES = {
  DASHBOARD: '/dashboard',
  INTEL: '/intel',
  SCENARIOS: '/scenarios',
} as const;

/** System override button configurations */
export const SYSTEM_OVERRIDES = [
  { id: 'bailout', label: 'BAILOUT_AGENTS', variant: 'amber' },
  { id: 'lockdown', label: 'EMERGENCY_LOCKDOWN', variant: 'error' },
  { id: 'patrol', label: 'PATROL_SWEEP', variant: 'green' },
  { id: 'reset', label: 'RESET_MARKET', variant: 'dim' },
] as const;

/** Canvas rendering constants */
export const CANVAS = {
  AGENT_RADIUS: 4,
  GRID_LINE_ALPHA: 0.1,
  AGENT_COLORS: {
    harvester: 0x33ff33,
    trader: 0xfdaf00,
    hoarder: 0xff6b6b,
    smuggler: 0x9000eb,
  },
} as const;

/** Animation durations in milliseconds */
export const ANIMATION = {
  FLICKER_DURATION: 100,
  BLINK_DURATION: 1000,
  GLITCH_DURATION: 2000,
  TRANSITION_DURATION: 150,
} as const;
