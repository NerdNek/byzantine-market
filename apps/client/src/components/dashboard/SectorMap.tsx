/**
 * SectorMap component — PixiJS canvas rendering the agent grid world.
 * Uses PixiJS v7 for performant 2D rendering of agents and sectors.
 * @module components/dashboard/SectorMap
 */

import { useEffect, useRef } from 'react';
import { useAgents } from '../../hooks/useGameState';

/**
 * Canvas-based sector map showing agent positions and behaviors.
 * Will be wired to PixiJS renderer in implementation phase.
 * @returns Sector map canvas container
 */
export function SectorMap(): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const agents = useAgents();

  useEffect(() => {
    // TODO: Initialize PixiJS Application and render agents
    // This will be implemented in the rendering task
    const container = containerRef.current;
    if (!container) return;

    return (): void => {
      // TODO: Cleanup PixiJS application
    };
  }, [agents]);

  return (
    <div
      id="sector-map"
      ref={containerRef}
      className="w-full h-full min-h-[400px] bg-bg-base grid-background terminal-border relative"
    >
      {/* PixiJS canvas will be mounted here */}
      <div className="absolute top-2 left-3 text-xs text-text-dim">
        SECTOR_MAP // {agents.length} AGENTS ACTIVE
      </div>
    </div>
  );
}
