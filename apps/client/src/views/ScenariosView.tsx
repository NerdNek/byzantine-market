/**
 * ScenariosView — scenario selection terminal (/scenarios).
 * Left: CLASSIFIED_FILES list (col-span-4). Right: Mission briefing (col-span-8).
 * @module views/ScenariosView
 */

import { ClassifiedFilesList } from '../components/scenarios/ClassifiedFilesList';
import { MissionBriefing } from '../components/scenarios/MissionBriefing';

/**
 * Scenarios view composing the file list and mission briefing panel.
 * @returns Scenarios view layout
 */
export function ScenariosView(): JSX.Element {
  return (
    <div id="scenarios-view" className="h-full p-3">
      <div className="grid grid-cols-12 gap-3 h-full">
        {/* Classified Files — col-span-4 */}
        <div className="col-span-12 lg:col-span-4">
          <ClassifiedFilesList />
        </div>

        {/* Mission Briefing — col-span-8 */}
        <div className="col-span-12 lg:col-span-8">
          <MissionBriefing />
        </div>
      </div>
    </div>
  );
}
