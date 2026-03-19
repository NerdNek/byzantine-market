/**
 * Client-side constants for the Byzantine Market UI.
 * @module constants
 */

/** Navigation route paths */
export const ROUTES = {
  DASHBOARD: '/dashboard',
  INTEL: '/intel',
  SCENARIOS: '/scenarios',
} as const;

/** Navigation items displayed in the sidebar */
export const NAV_ITEMS = [
  { label: 'COCKPIT', path: ROUTES.DASHBOARD, icon: '◈' },
  { label: 'CTRL_PANEL', path: ROUTES.INTEL, icon: '◆' },
  { label: 'SCENARIO_SEL', path: ROUTES.SCENARIOS, icon: '◇' },
] as const;

/** Slider configuration ranges */
export const SLIDER_CONFIG = {
  TAX_RATE: { min: 0, max: 100, step: 1, label: 'TAX_RATE' },
  INTEREST_RATE: { min: 0, max: 50, step: 0.5, label: 'INTEREST_RATE' },
  WOOD_SCARCITY: { min: 0, max: 100, step: 1, label: 'WOOD_SCARCITY' },
  IRON_SCARCITY: { min: 0, max: 100, step: 1, label: 'IRON_SCARCITY' },
  DATA_SCARCITY: { min: 0, max: 100, step: 1, label: 'DATA_SCARCITY' },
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
    COMPLIANT: 0x33ff33,
    HOARDING: 0xfdaf00,
    EVADING: 0xff6b6b,
    BLACK_MARKET: 0x9000eb,
  },
} as const;

/** Animation durations in milliseconds */
export const ANIMATION = {
  FLICKER_DURATION: 100,
  BLINK_DURATION: 1000,
  GLITCH_DURATION: 2000,
  TRANSITION_DURATION: 150,
} as const;
