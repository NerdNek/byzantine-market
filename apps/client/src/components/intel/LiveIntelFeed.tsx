/**
 * LiveIntelFeed component — scrolling event log showing intel events.
 * Displays timestamped events with severity badges.
 * @module components/intel/LiveIntelFeed
 */

import { useEvents } from '../../hooks/useGameState';
import { StatusBadge } from '../shared/StatusBadge';
import { CursorBlink } from '../shared/CursorBlink';

/**
 * Live intel feed displaying incoming events with severity levels.
 * @returns Intel feed panel
 */
export function LiveIntelFeed(): JSX.Element {
  const events = useEvents();

  return (
    <div id="live-intel-feed" className="bg-bg-surface terminal-border p-3 h-full flex flex-col">
      <div className="flex items-center gap-2 text-xs text-text-dim mb-3">
        <span>LIVE_INTEL_FEED</span>
        <CursorBlink />
      </div>

      <div className="flex-1 overflow-y-auto space-y-1">
        {events.length === 0 ? (
          <div className="text-text-dim text-xs py-4 text-center">
            AWAITING_INTEL...
          </div>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="flex items-start gap-2 text-xs py-1 border-b border-border-primary/10"
            >
              <StatusBadge severity={event.severity} />
              <span className="text-text-dim font-mono shrink-0">
                {new Date(event.timestamp).toLocaleTimeString()}
              </span>
              <span className="text-text-secondary flex-1">
                {event.message}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
