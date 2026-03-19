/**
 * ClassifiedFilesList component — scenario selection list.
 * Displays available mission scenarios as classified files.
 * @module components/scenarios/ClassifiedFilesList
 */

import { useGameStore } from '../../stores/gameStore';

/** Placeholder scenario data for the scaffold */
const PLACEHOLDER_SCENARIOS = [
  { id: 'sc-001', codename: 'MARKET_GENESIS', classification: 'CLASSIFIED' as const },
  { id: 'sc-002', codename: 'TAX_REVOLT', classification: 'TOP_SECRET' as const },
  { id: 'sc-003', codename: 'BLACK_MARKET_RISE', classification: 'EYES_ONLY' as const },
  { id: 'sc-004', codename: 'RESOURCE_COLLAPSE', classification: 'CLASSIFIED' as const },
] as const;

/** Classification badge colors */
const CLASSIFICATION_STYLES: Record<string, string> = {
  CLASSIFIED: 'text-amber',
  TOP_SECRET: 'text-error-text',
  EYES_ONLY: 'text-bm-text',
} as const;

/**
 * Scrollable list of classified scenario files.
 * @returns Classified files list panel
 */
export function ClassifiedFilesList(): JSX.Element {
  const selectedId = useGameStore((state) => state.selectedScenarioId);
  const selectScenario = useGameStore((state) => state.selectScenario);

  return (
    <div id="classified-files" className="bg-bg-surface terminal-border p-3 h-full flex flex-col">
      <div className="text-xs text-text-dim mb-3">CLASSIFIED_FILES</div>

      <div className="flex-1 overflow-y-auto space-y-1">
        {PLACEHOLDER_SCENARIOS.map((scenario) => (
          <button
            key={scenario.id}
            type="button"
            onClick={(): void => selectScenario(scenario.id)}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-colors flicker-hover text-left ${
              selectedId === scenario.id
                ? 'bg-bg-surface-high text-green'
                : 'text-text-secondary hover:bg-bg-surface-high'
            }`}
          >
            <span className="font-mono">{scenario.codename}</span>
            <span className={`text-[10px] ${CLASSIFICATION_STYLES[scenario.classification]}`}>
              [{scenario.classification}]
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
