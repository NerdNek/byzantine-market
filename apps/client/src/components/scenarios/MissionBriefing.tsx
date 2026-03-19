/**
 * MissionBriefing component — detailed scenario briefing panel.
 * Shows selected scenario objectives, difficulty, and config.
 * @module components/scenarios/MissionBriefing
 */

import { useGameStore } from '../../stores/gameStore';
import { CursorBlink } from '../shared/CursorBlink';

/**
 * Mission briefing detail panel for the selected scenario.
 * @returns Mission briefing panel
 */
export function MissionBriefing(): JSX.Element {
  const selectedId = useGameStore((state) => state.selectedScenarioId);

  if (!selectedId) {
    return (
      <div id="mission-briefing" className="bg-bg-surface terminal-border p-3 h-full flex items-center justify-center">
        <div className="text-center">
          <div className="text-text-dim text-xs mb-2">
            SELECT A FILE TO VIEW BRIEFING
          </div>
          <CursorBlink className="text-green" />
        </div>
      </div>
    );
  }

  return (
    <div id="mission-briefing" className="bg-bg-surface terminal-border p-3 h-full">
      <div className="text-xs text-text-dim mb-3">MISSION_BRIEFING</div>

      <div className="space-y-4">
        <div>
          <span className="text-text-dim text-xs">CODENAME: </span>
          <span className="text-green phosphor-glow text-sm font-mono">
            {selectedId}
          </span>
        </div>

        <div className="border-t border-border-primary/15 pt-3">
          <div className="text-text-dim text-xs mb-2">OBJECTIVES:</div>
          <div className="text-text-secondary text-xs space-y-1">
            <div>▸ BRIEFING DATA WILL LOAD FROM SERVER</div>
            <div>▸ SCENARIO PARAMETERS PENDING</div>
          </div>
        </div>

        <div className="border-t border-border-primary/15 pt-3">
          <button
            type="button"
            className="w-full px-4 py-2 text-xs bg-green text-text-on-green terminal-border flicker-hover transition-colors hover:bg-green-bright font-bold"
          >
            ▶ INITIATE_SCENARIO
          </button>
        </div>
      </div>
    </div>
  );
}
