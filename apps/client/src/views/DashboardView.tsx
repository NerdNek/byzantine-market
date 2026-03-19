/**
 * DashboardView — main surveillance cockpit screen (/dashboard).
 * Left: Sector Map (col-span-8). Right: Market Chart + Tactical Controls (col-span-4).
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
    <div id="dashboard-view" className="h-full p-3">
      <div className="grid grid-cols-12 gap-3 h-full">
        {/* Sector Map — col-span-8 */}
        <div className="col-span-12 lg:col-span-8">
          <SectorMap />
        </div>

        {/* Right Panel — col-span-4 */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-3">
          <MarketChart />
          <TacticalControls />
        </div>
      </div>
    </div>
  );
}
