/**
 * DashboardView — main surveillance cockpit screen (/dashboard).
 * Grid layout: SectorMap col-span-8, MarketChart + TacticalControls col-span-4.
 * @module views/DashboardView
 */

import { SectorMap } from '../components/dashboard/SectorMap';
import { MarketChart } from '../components/dashboard/MarketChart';
import { TacticalControls } from '../components/dashboard/TacticalControls';

/**
 * Dashboard view composing the sector map and right-side panels.
 * @returns Dashboard view layout
 */
export function DashboardView(): JSX.Element {
  return (
    <div
      id="dashboard-view"
      className="grid grid-cols-12 gap-4 p-4"
      style={{ height: 'calc(100vh - var(--topbar-height))' }}
    >
      {/* Sector Map — col-span-8 */}
      <div className="col-span-12 lg:col-span-8 min-h-0">
        <SectorMap />
      </div>

      {/* Right Column — col-span-4 */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 min-h-0 overflow-y-auto">
        <MarketChart />
        <TacticalControls />
      </div>
    </div>
  );
}
