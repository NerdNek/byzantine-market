/**
 * SectorMap — PixiJS canvas rendering the agent grid world.
 * Layered rendering: grid → nodes → blackMarket → agents → collectors → overlays.
 * Sprite pooling for agents. Smooth interpolation decoupled from WS ticks.
 * @module components/dashboard/SectorMap
 */

import { useEffect, useRef, memo, useCallback } from 'react';
import { Application, Container, Graphics } from 'pixi.js';
import type { Agent, Position } from '@byzantine-market/shared/src/types';
import { GRID, MAX_AGENTS, RESOURCE_NODES } from '@byzantine-market/shared/src/constants';
import { useGameState } from '../../hooks/useGameState';

/** Rendering constants */
const COLORS = {
  BG: 0x0e0e0e,
  GRID_LINE: 0x0d1624,
  NODE_ACTIVE: 0x2a5a3a,
  NODE_INNER: 0x39d353,
  NODE_DEPLETED: 0x1a3a1a,
  HARVESTER: 0x33ff33,
  TRADER: 0x4a9eff,
  HOARDER: 0xfdaf00,
  SMUGGLER: 0xe05252,
  COLLECTOR: 0xe8e8e8,
  PATROL_RADIUS: 0xe8e8e8,
  BM_FILL: 0x1a0d2e,
  BM_BORDER: 0x3a1a6a,
  BM_LABEL: 0x5a2a9a,
} as const;

const AGENT_SIZE = 4;
const NODE_SIZE = 12;
const NODE_INNER = 6;
const LERP_SPEED = 0.12;

/** Agent color lookup by behavior */
function agentColor(type: Agent['type']): number {
  const map: Record<Agent['type'], number> = {
    harvester: COLORS.HARVESTER,
    trader: COLORS.TRADER,
    hoarder: COLORS.HOARDER,
    smuggler: COLORS.SMUGGLER,
  };
  return map[type];
}

/** Pooled agent sprite data */
interface AgentSprite {
  gfx: Graphics;
  currentX: number;
  currentY: number;
  targetX: number;
  targetY: number;
  visible: boolean;
}

/**
 * Sector Map canvas with PixiJS rendering.
 * Wrapped in React.memo to avoid unnecessary re-renders.
 */
export const SectorMap = memo(function SectorMap(): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const agentPoolRef = useRef<AgentSprite[]>([]);
  const nodeGfxRef = useRef<Graphics[]>([]);
  const { gameState } = useGameState();

  /** Convert grid position to pixel coordinates */
  const toPixel = useCallback((pos: Position, tileW: number, tileH: number): { px: number; py: number } => ({
    px: pos.x * tileW + tileW / 2,
    py: pos.y * tileH + tileH / 2,
  }), []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const width = el.clientWidth;
    const height = el.clientHeight;
    const tileW = width / GRID.COLS;
    const tileH = height / GRID.ROWS;

    /* ── PixiJS Application ─────────────────────────── */
    const app = new Application({
      width,
      height,
      background: COLORS.BG,
      antialias: false,
      resolution: window.devicePixelRatio,
      autoDensity: true,
    });
    el.appendChild(app.view as HTMLCanvasElement);
    appRef.current = app;

    /* ── Layers ──────────────────────────────────────── */
    const gridLayer = new Container();
    const nodeLayer = new Container();
    const bmLayer = new Container();
    const agentLayer = new Container();
    const collectorLayer = new Container();
    const overlayLayer = new Container();

    app.stage.addChild(gridLayer, nodeLayer, bmLayer, agentLayer, collectorLayer, overlayLayer);

    /* ── Grid Lines ──────────────────────────────────── */
    const gridGfx = new Graphics();
    gridGfx.lineStyle(0.5, COLORS.GRID_LINE, 1);
    for (let x = 0; x <= GRID.COLS; x++) {
      gridGfx.moveTo(x * tileW, 0);
      gridGfx.lineTo(x * tileW, height);
    }
    for (let y = 0; y <= GRID.ROWS; y++) {
      gridGfx.moveTo(0, y * tileH);
      gridGfx.lineTo(width, y * tileH);
    }
    gridLayer.addChild(gridGfx);

    /* ── Resource Nodes ──────────────────────────────── */
    const nodeGraphics: Graphics[] = [];
    for (const pos of RESOURCE_NODES) {
      const gfx = new Graphics();
      const { px, py } = toPixel(pos, tileW, tileH);

      // Outer rect
      gfx.beginFill(COLORS.NODE_ACTIVE);
      gfx.drawRect(-NODE_SIZE / 2, -NODE_SIZE / 2, NODE_SIZE, NODE_SIZE);
      gfx.endFill();

      // Inner rect
      gfx.beginFill(COLORS.NODE_INNER);
      gfx.drawRect(-NODE_INNER / 2, -NODE_INNER / 2, NODE_INNER, NODE_INNER);
      gfx.endFill();

      gfx.position.set(px, py);
      nodeLayer.addChild(gfx);
      nodeGraphics.push(gfx);
    }
    nodeGfxRef.current = nodeGraphics;

    /* ── Agent Sprite Pool ───────────────────────────── */
    const pool: AgentSprite[] = [];
    for (let i = 0; i < MAX_AGENTS; i++) {
      const gfx = new Graphics();
      gfx.beginFill(COLORS.HARVESTER);
      gfx.drawRect(-AGENT_SIZE / 2, -AGENT_SIZE / 2, AGENT_SIZE, AGENT_SIZE);
      gfx.endFill();
      gfx.visible = false;
      agentLayer.addChild(gfx);
      pool.push({
        gfx,
        currentX: 0,
        currentY: 0,
        targetX: 0,
        targetY: 0,
        visible: false,
      });
    }
    agentPoolRef.current = pool;

    /* ── Ticker: interpolation + node pulse ──────────── */
    let pulsePhase = 0;
    app.ticker.add((delta) => {
      // Agent interpolation
      for (const sprite of pool) {
        if (!sprite.visible) continue;
        sprite.currentX += (sprite.targetX - sprite.currentX) * LERP_SPEED * delta;
        sprite.currentY += (sprite.targetY - sprite.currentY) * LERP_SPEED * delta;
        sprite.gfx.position.set(sprite.currentX, sprite.currentY);
      }

      // Node pulse
      pulsePhase += 0.03 * delta;
      const pulseScale = 1.0 + 0.1 * Math.sin(pulsePhase);
      for (const ng of nodeGraphics) {
        if (ng.visible) {
          ng.scale.set(pulseScale);
        }
      }
    });

    /* ── Cleanup ─────────────────────────────────────── */
    return (): void => {
      app.destroy(true, { children: true, texture: true });
      appRef.current = null;
    };
  }, [toPixel]);

  /* ── Sync game state to sprites ────────────────────── */
  useEffect(() => {
    if (!appRef.current || !containerRef.current) return;

    const el = containerRef.current;
    const tileW = el.clientWidth / GRID.COLS;
    const tileH = el.clientHeight / GRID.ROWS;
    const pool = agentPoolRef.current;
    const agents = gameState?.agents ?? [];

    // Update agent sprites
    for (let i = 0; i < MAX_AGENTS; i++) {
      const sprite = pool[i];
      if (!sprite) continue;

      if (i < agents.length) {
        const agent = agents[i]!;
        const { px, py } = toPixel(agent.target, tileW, tileH);

        // Update color if type changed
        sprite.gfx.clear();
        sprite.gfx.beginFill(agentColor(agent.type));
        sprite.gfx.drawRect(-AGENT_SIZE / 2, -AGENT_SIZE / 2, AGENT_SIZE, AGENT_SIZE);
        sprite.gfx.endFill();

        // Set target for interpolation
        sprite.targetX = px;
        sprite.targetY = py;

        // First frame: snap to position
        if (!sprite.visible) {
          const startPos = toPixel(agent.position, tileW, tileH);
          sprite.currentX = startPos.px;
          sprite.currentY = startPos.py;
          sprite.gfx.position.set(sprite.currentX, sprite.currentY);
        }

        sprite.gfx.visible = true;
        sprite.visible = true;
      } else {
        sprite.gfx.visible = false;
        sprite.visible = false;
      }
    }

    // Update resource node depletion
    const depletedSet = new Set<string>();
    // Placeholder depletion logic — will be driven by server
    for (let i = 0; i < nodeGfxRef.current.length; i++) {
      const gfx = nodeGfxRef.current[i];
      if (!gfx) continue;
      const isDepleted = depletedSet.has(`${RESOURCE_NODES[i]?.x},${RESOURCE_NODES[i]?.y}`);
      if (isDepleted) {
        gfx.tint = 0x666666;
      } else {
        gfx.tint = 0xffffff;
      }
    }
  }, [gameState, toPixel]);

  const mousePos = useRef({ x: 0, y: 0 });

  return (
    <div className="relative h-full w-full overflow-hidden terminal-border grid-background" style={{ background: 'var(--bg-surface-low)' }}>
      {/* PixiJS mount point */}
      <div
        ref={containerRef}
        id="sector-map-canvas"
        className="absolute inset-0"
        onMouseMove={(e): void => {
          const rect = e.currentTarget.getBoundingClientRect();
          mousePos.current = {
            x: Math.floor(((e.clientX - rect.left) / rect.width) * GRID.COLS),
            y: Math.floor(((e.clientY - rect.top) / rect.height) * GRID.ROWS),
          };
        }}
      />

      {/* HUD Overlay */}
      <div
        className="absolute top-2 left-2 z-10 p-2"
        style={{
          background: 'rgba(32,31,31,0.8)',
          border: '1px solid rgba(60,75,54,0.2)',
        }}
      >
        <div className="phosphor-glow font-bold" style={{ fontSize: '0.625rem', color: 'var(--color-green)' }}>
          LOCATION_MATRIX :: SECTOR_7G
        </div>
        <div className="uppercase" style={{ fontSize: '0.5rem', color: 'var(--text-dim)' }}>
          Surveillance Active: 98.4% Coverage
        </div>
      </div>

      {/* Coordinate readout */}
      <div
        className="absolute bottom-2 right-2 font-mono"
        style={{ fontSize: '0.5rem', color: 'var(--text-dim)', opacity: 0.4 }}
      >
        X: {mousePos.current.x} | Y: {mousePos.current.y} | Z: 0.00
      </div>
    </div>
  );
});
