/**
 * ScenariosView — SCENARIO_SEL screen layout (/scenarios).
 * Grid: ClassifiedFilesList (col-span-4) + MissionBriefing (col-span-8).
 * @module views/ScenariosView
 */

import { useState, useMemo } from 'react';
import { SCENARIOS } from '@byzantine-market/shared/src/constants';
import { ClassifiedFilesList } from '../components/scenarios/ClassifiedFilesList';
import { MissionBriefing } from '../components/scenarios/MissionBriefing';

/**
 * Scenarios view composing file list and mission briefing.
 * @returns Scenarios view layout
 */
export function ScenariosView(): JSX.Element {
  const [selectedId, setSelectedId] = useState<string | null>(SCENARIOS[0]?.id ?? null);

  const selectedScenario = useMemo(
    () => SCENARIOS.find((s) => s.id === selectedId) ?? null,
    [selectedId],
  );

  return (
    <div
      id="scenarios-view"
      className="grid grid-cols-12 gap-6 p-6"
      style={{
        minHeight: 'calc(100vh - var(--topbar-height))',
      }}
    >
      {/* Left: Classified Files */}
      <div className="col-span-12 lg:col-span-4">
        <ClassifiedFilesList selectedId={selectedId} onSelect={setSelectedId} />
      </div>

      {/* Right: Mission Briefing */}
      <div className="col-span-12 lg:col-span-8 min-h-0">
        <MissionBriefing scenario={selectedScenario} />
      </div>
    </div>
  );
}
