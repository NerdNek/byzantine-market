/**
 * IntelView — CTRL_PANEL screen layout (/intel).
 * Grid: LiveIntelFeed (col-span-7) + EconomicModulators + SystemOverrides (col-span-5).
 * @module views/IntelView
 */

import { LiveIntelFeed } from '../components/intel/LiveIntelFeed';
import { EconomicModulators } from '../components/intel/EconomicModulators';
import { SystemOverrides } from '../components/intel/SystemOverrides';

/**
 * Intel view composing feed, modulators, and overrides.
 * @returns Intel view layout
 */
export function IntelView(): JSX.Element {
  return (
    <div
      id="intel-view"
      className="grid grid-cols-12 gap-4 p-6"
      style={{ height: 'calc(100vh - var(--topbar-height))' }}
    >
      {/* Left: Live Intel Feed */}
      <div className="col-span-12 lg:col-span-7 min-h-0">
        <LiveIntelFeed />
      </div>

      {/* Right: Economic Modulators + System Overrides */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 min-h-0">
        <EconomicModulators />
        <SystemOverrides />
      </div>
    </div>
  );
}
