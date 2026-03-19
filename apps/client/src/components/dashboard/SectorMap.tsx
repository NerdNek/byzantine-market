/**
 * SectorMap component — PixiJS canvas rendering the agent grid world.
 * @module components/dashboard/SectorMap
 */

import { useEffect, useRef } from 'react';
import { useAgents } from '../../hooks/useGameState';

/**
 * Canvas-based sector map showing agent positions and behaviors.
 * @returns Sector map canvas container
 */
export function SectorMap(): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const agents = useAgents();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    // TODO: Initialize PixiJS Application and render agents
    return (): void => {
      // TODO: Cleanup PixiJS application
    };
  }, [agents]);

  return (
    <div
      id="sector-map"
      ref={containerRef}
      className="w-full h-full min-h-[400px] grid-background terminal-border relative"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="absolute top-2 left-3 text-xs" style={{ color: 'var(--text-dim)' }}>
        SECTOR_MAP // {agents.length} AGENTS ACTIVE
      </div>
    </div>
  );
}
