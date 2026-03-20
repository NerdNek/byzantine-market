/**
 * ClassifiedFilesList — scenario selection cards + system memory status.
 * @module components/scenarios/ClassifiedFilesList
 */

import { SCENARIOS } from '@byzantine-market/shared/src/constants';
import type { ScenarioClassification } from '@byzantine-market/shared/src/types';

interface ClassifiedFilesListProps {
  readonly selectedId: string | null;
  readonly onSelect: (id: string) => void;
}

/** Classification badge colors */
function classificationBadge(c: ScenarioClassification, isSelected: boolean): JSX.Element {
  const styles: Record<ScenarioClassification, { border: string; color: string; bg: string }> = {
    STABLE: { border: 'rgba(60,75,54,0.3)', color: 'var(--text-dim)', bg: 'transparent' },
    CRITICAL: { border: '#690005', color: '#ffffff', bg: '#690005' },
    LOCKED: { border: 'var(--color-amber)', color: 'var(--color-amber)', bg: 'transparent' },
  };
  const s = isSelected && c === 'CRITICAL'
    ? styles.CRITICAL
    : styles[c];

  return (
    <span
      className="px-1.5 py-0.5 text-xs font-bold uppercase"
      style={{
        border: `1px solid ${s.border}`,
        color: s.color,
        background: s.bg,
        fontSize: '0.55rem',
      }}
    >
      {c}
    </span>
  );
}

/**
 * Classified files list with scenario selection cards.
 * @param props - selectedId and onSelect callback
 * @returns File list panel
 */
export function ClassifiedFilesList({ selectedId, onSelect }: ClassifiedFilesListProps): JSX.Element {
  return (
    <div className="flex flex-col gap-4">
      {/* CLASSIFIED_FILES card */}
      <div
        className="p-4"
        style={{
          background: 'var(--bg-surface-low)',
          border: '1px solid rgba(60,75,54,0.2)',
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: 'var(--color-green)' }}>
            folder_open
          </span>
          <span
            className="font-bold tracking-widest"
            style={{ fontSize: '0.875rem', color: 'var(--color-green)' }}
          >
            CLASSIFIED_FILES
          </span>
        </div>

        {/* Scenario Items */}
        <div className="space-y-2">
          {SCENARIOS.map((scenario) => {
            const isSelected = selectedId === scenario.id;
            const isLocked = scenario.classification === 'LOCKED';

            return (
              <button
                key={scenario.id}
                type="button"
                onClick={(): void => onSelect(scenario.id)}
                className="w-full text-left p-3 transition-all cursor-pointer"
                style={{
                  borderLeft: `2px solid ${isSelected ? 'var(--color-green)' : 'transparent'}`,
                  background: isSelected
                    ? 'var(--bg-surface-high)'
                    : 'rgba(42,42,42,0.3)',
                  boxShadow: isSelected
                    ? 'inset 0 0 10px rgba(51,255,51,0.1)'
                    : 'none',
                  opacity: isLocked && !isSelected ? 0.6 : 1,
                }}
              >
                {/* File ID + Badge */}
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={isSelected ? 'font-bold' : ''}
                    style={{
                      fontSize: '0.65rem',
                      color: isSelected ? 'var(--color-green)' : 'var(--text-dim)',
                    }}
                  >
                    {scenario.fileId}
                  </span>
                  {classificationBadge(scenario.classification, isSelected)}
                </div>

                {/* Name */}
                <div
                  className={`font-bold ${isSelected ? 'phosphor-glow font-extrabold' : ''}`}
                  style={{
                    fontSize: '1rem',
                    color: isSelected ? 'var(--color-green)' : 'var(--text-primary)',
                  }}
                >
                  {scenario.name}
                </div>

                {/* Description */}
                <div
                  className="leading-tight mt-1"
                  style={{
                    fontSize: '0.625rem',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-dim)',
                  }}
                >
                  {scenario.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SYSTEM_MEMORY_STATUS card */}
      <div
        className="p-4 font-mono"
        style={{
          background: 'var(--bg-surface-low)',
          border: '1px solid rgba(60,75,54,0.2)',
          fontSize: '0.65rem',
        }}
      >
        <div className="font-bold mb-2" style={{ color: 'var(--color-amber)' }}>
          SYSTEM_MEMORY_STATUS
        </div>
        {/* Progress bar */}
        <div className="h-2 mb-2" style={{ background: 'var(--bg-surface-high)' }}>
          <div className="h-full" style={{ width: '74%', background: 'var(--color-amber)' }} />
        </div>
        <div className="flex justify-between" style={{ color: 'var(--text-dim)' }}>
          <span>74% LOADED</span>
          <span>OFFLINE_SYNC</span>
        </div>
      </div>
    </div>
  );
}
