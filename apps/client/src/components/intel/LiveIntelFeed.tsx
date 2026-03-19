/**
 * LiveIntelFeed component — scrolling event log.
 * @module components/intel/LiveIntelFeed
 */

import { CursorBlink } from '../shared/CursorBlink';

/**
 * Live intel feed displaying incoming events.
 * Events will be wired from WebSocket in a later task.
 * @returns Intel feed panel
 */
export function LiveIntelFeed(): JSX.Element {
  return (
    <div id="live-intel-feed" className="terminal-border p-3 h-full flex flex-col" style={{ background: 'var(--bg-surface)' }}>
      <div className="flex items-center gap-2 text-xs mb-3" style={{ color: 'var(--text-dim)' }}>
        <span>LIVE_INTEL_FEED</span>
        <CursorBlink />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="text-xs py-4 text-center" style={{ color: 'var(--text-dim)' }}>
          AWAITING_INTEL...
        </div>
      </div>
    </div>
  );
}
