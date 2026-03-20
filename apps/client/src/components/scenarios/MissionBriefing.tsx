/**
 * MissionBriefing — detailed scenario briefing panel with watermark,
 * metadata, modifiers, behavior model, and action buttons.
 * @module components/scenarios/MissionBriefing
 */

import { useNavigate } from 'react-router-dom';
import type { Scenario } from '@byzantine-market/shared/src/types';
import { CursorBlink } from '../shared/CursorBlink';

/** Static scenario content keyed by scenario ID */
interface ScenarioContent {
  readonly date: string;
  readonly sector: string;
  readonly abbreviation: string;
  readonly summary: string;
  readonly modifiers: readonly { key: string; value: string }[];
  readonly behaviors: readonly string[];
}

const SCENARIO_CONTENT: Record<string, ScenarioContent> = {
  laissez_faire: {
    date: '14_OCT_1987',
    sector: '01-ALPHA',
    abbreviation: 'L-F',
    summary:
      'All price controls have been lifted. Markets are moving freely. But without intervention, inequality compounds. Some agents have already accumulated ten times the resources of their neighbors.',
    modifiers: [
      { key: 'INTEREST_RATES', value: '0.0%' },
      { key: 'INFLATION_TICK', value: '+0.3%/MIN' },
      { key: 'RESOURCE_SPAWN', value: '+100%' },
      { key: 'CASH_LIQUIDITY', value: 'ABUNDANT' },
    ],
    behaviors: [
      'WEALTH_INEQUALITY_RISING',
      'SPECULATION_ENABLED',
      'HOARDING_RISK:LOW_INITIAL',
      'REVOLT_PRESSURE:SLOW_DECAY',
    ],
  },
  stagflation: {
    date: '14_OCT_1987',
    sector: '07-OMEGA',
    abbreviation: 'STG',
    summary:
      'Currency devaluation has triggered market paralysis. High interest rates stifle trade. Revolt pressure starts elevated. The population grows restless as purchasing power evaporates. Stabilize before total collapse.',
    modifiers: [
      { key: 'INTEREST_RATES', value: '12.0%' },
      { key: 'INFLATION_TICK', value: '+1.8%/MIN' },
      { key: 'RESOURCE_SPAWN', value: '-40%' },
      { key: 'CASH_LIQUIDITY', value: 'FROZEN' },
    ],
    behaviors: [
      'AGGRESSIVE_HOARDING_ENABLED',
      'TRUST_METRIC_DECAY:RAPID',
      'BARTER_PRIORITY:HIGH',
      'SURVEILLANCE_EVASION:ACTIVE',
    ],
  },
  gilded_market: {
    date: '14_OCT_1987',
    sector: '03-DELTA',
    abbreviation: 'GGM',
    summary:
      'DATA commodities are flooding sector markets, destroying price signals. Iron and Wood traders are being crowded out. The player must induce scarcity carefully — or trigger a cascade.',
    modifiers: [
      { key: 'INTEREST_RATES', value: '8.0%' },
      { key: 'DATA_SUPPLY', value: '+300%' },
      { key: 'IRON_WOOD', value: 'NOMINAL' },
      { key: 'DATA_PRICE', value: '0.1x' },
    ],
    behaviors: [
      'DATA_OVERSUPPLY:ACTIVE',
      'SPECIALIZATION_HAYWIRE',
      'PRICE_SIGNAL:BROKEN',
      'HOARDING_RISK:IRON_WOOD',
    ],
  },
};

interface MissionBriefingProps {
  readonly scenario: Scenario | null;
}

/**
 * Mission briefing detail panel for a selected scenario.
 * @param props - The selected scenario, or null for empty state
 * @returns Briefing panel
 */
export function MissionBriefing({ scenario }: MissionBriefingProps): JSX.Element {
  const navigate = useNavigate();

  if (!scenario) {
    return (
      <div
        className="h-full flex items-center justify-center font-mono"
        style={{
          background: 'var(--bg-surface-low)',
          border: '1px solid rgba(60,75,54,0.2)',
          color: 'var(--text-dim)',
          fontSize: '0.75rem',
        }}
      >
        <div className="text-center">
          <div className="mb-2 phosphor-glow" style={{ color: 'var(--color-green)' }}>
            SELECT A CLASSIFIED FILE TO DECRYPT
          </div>
          <div style={{ fontSize: '0.6rem' }}>AWAITING_INPUT...</div>
        </div>
      </div>
    );
  }

  const content = SCENARIO_CONTENT[scenario.id];
  if (!content) return <div>UNKNOWN_SCENARIO</div>;

  return (
    <div
      className="relative overflow-hidden h-full flex flex-col p-6"
      style={{
        background: 'var(--bg-surface-low)',
        border: '1px solid rgba(60,75,54,0.2)',
      }}
    >
      {/* Watermark */}
      <div
        className="absolute top-0 right-0 p-4 pointer-events-none select-none"
        style={{ opacity: 0.2 }}
      >
        <div className="font-bold leading-none" style={{ fontSize: '4rem', color: 'var(--text-dim)' }}>
          {content.abbreviation}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>DEPT_INTEL_87</div>
      </div>

      {/* Header */}
      <div className="pb-4 mb-6" style={{ borderBottom: '1px solid rgba(60,75,54,0.3)' }}>
        <div
          className="font-bold tracking-tighter mb-1"
          style={{ fontSize: '0.75rem', color: 'var(--color-green)' }}
        >
          DECRYPTING MISSION_BRIEFING... SUCCESS.
        </div>
        <div
          className="font-black tracking-tighter phosphor-glow"
          style={{ fontSize: '1.875rem', color: 'var(--text-primary)' }}
        >
          {scenario.name}
        </div>
        <div className="flex gap-4 mt-2" style={{ fontSize: '0.65rem', color: 'var(--text-dim)' }}>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>calendar_today</span>
            DATE: {content.date}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined" style={{ fontSize: '0.875rem' }}>location_on</span>
            SECTOR: {content.sector}
          </span>
        </div>
      </div>

      {/* Article body */}
      <div className="flex-grow space-y-6 font-mono">
        {/* CORE_SUMMARY */}
        <div>
          <div
            className="font-bold w-fit pb-1 mb-3"
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-green)',
              borderBottom: '1px solid rgba(51,255,51,0.2)',
            }}
          >
            CORE_SUMMARY
          </div>
          <p
            className="italic leading-relaxed"
            style={{ fontSize: '0.875rem', color: 'rgba(232,232,232,0.8)' }}
          >
            {content.summary}
          </p>
        </div>

        {/* Two-column grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* ENVIRONMENTAL_MODIFIERS */}
          <div
            className="p-4"
            style={{
              background: 'rgba(42,42,42,0.5)',
              borderLeft: '2px solid var(--color-amber)',
            }}
          >
            <div
              className="font-bold mb-3"
              style={{ fontSize: '0.65rem', color: 'var(--color-amber)' }}
            >
              ENVIRONMENTAL_MODIFIERS
            </div>
            <div className="space-y-2">
              {content.modifiers.map((mod) => (
                <div
                  key={mod.key}
                  className="flex justify-between"
                  style={{ fontSize: '0.7rem' }}
                >
                  <span style={{ color: 'var(--text-dim)' }}>{mod.key}</span>
                  <span style={{ color: 'var(--text-primary)' }}>{mod.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AGENT_BEHAVIOR_MODEL */}
          <div
            className="p-4"
            style={{
              background: 'rgba(42,42,42,0.5)',
              borderLeft: '2px solid var(--color-green)',
            }}
          >
            <div
              className="font-bold mb-3"
              style={{ fontSize: '0.65rem', color: 'var(--color-green)' }}
            >
              AGENT_BEHAVIOR_MODEL
            </div>
            <div className="space-y-2">
              {content.behaviors.map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2"
                  style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}
                >
                  <span
                    className="shrink-0"
                    style={{
                      width: '4px',
                      height: '4px',
                      background: 'var(--color-green)',
                      display: 'inline-block',
                    }}
                  />
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom action section */}
      <div className="pt-4" style={{ borderTop: '1px solid rgba(60,75,54,0.1)' }}>
        {/* Terminal line */}
        <div className="font-mono mb-4" style={{ fontSize: '0.7rem' }}>
          <span className="font-bold" style={{ color: 'var(--color-green)' }}>$ root_access:</span>
          <span style={{ color: 'var(--text-primary)' }}> INITIALIZING_SIMULATION_PARAMETERS...</span>
          <CursorBlink className="ml-1" />
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            id="enter-simulation-btn"
            type="button"
            onClick={(): void => {
              navigate('/dashboard');
            }}
            className="flex items-center gap-2 font-black tracking-widest flicker-hover active:scale-95 transition-transform"
            style={{
              fontSize: '0.875rem',
              background: '#33FF33',
              color: '#003a02',
              padding: '0.75rem 1.5rem',
              border: 'none',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>play_arrow</span>
            ENTER_SIMULATION
          </button>

          <button
            id="modify-params-btn"
            type="button"
            onClick={(): void => {
              navigate('/intel');
            }}
            className="flex items-center gap-2 tracking-widest transition-colors"
            style={{
              fontSize: '0.875rem',
              background: 'transparent',
              color: 'var(--text-dim)',
              padding: '0.75rem 1.5rem',
              border: '1px solid rgba(60,75,54,0.3)',
            }}
          >
            MODIFY_PARAMETERS
          </button>
        </div>
      </div>
    </div>
  );
}
