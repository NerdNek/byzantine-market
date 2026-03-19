/**
 * IntelView — intelligence & control center (/intel).
 * Left: LIVE_INTEL_FEED (col-span-7). Right: ECONOMIC_MODULATORS + SYSTEM_OVERRIDES (col-span-5).
 * @module views/IntelView
 */

import { LiveIntelFeed } from '../components/intel/LiveIntelFeed';
import { EconomicModulators } from '../components/intel/EconomicModulators';
import { SystemOverrides } from '../components/intel/SystemOverrides';

/**
 * Intel view composing the intel feed and control panels.
 * @returns Intel view layout
 */
export function IntelView(): JSX.Element {
  return (
    <div id="intel-view" className="h-full p-3">
      <div className="grid grid-cols-12 gap-3 h-full">
        {/* Intel Feed — col-span-7 */}
        <div className="col-span-12 lg:col-span-7">
          <LiveIntelFeed />
        </div>

        {/* Control Panel — col-span-5 */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-3">
          <EconomicModulators />
          <SystemOverrides />
        </div>
      </div>
    </div>
  );
}
