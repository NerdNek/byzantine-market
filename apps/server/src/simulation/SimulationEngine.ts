/**
 * Simulation engine — orchestrates the game loop and agent updates.
 * @module simulation/SimulationEngine
 */

import type { GamePhase, GameStateSnapshot, EconomicControls } from '@byzantine-market/shared/src/types';
import { TICK_RATE_MS, DEFAULT_GDP_TARGET, REVOLT_THRESHOLD } from '@byzantine-market/shared/src/constants';

/** Simulation tick callback type */
type TickCallback = (snapshot: GameStateSnapshot) => void;

/**
 * Core simulation engine managing the game loop.
 * Coordinates agents, market, and tax collection each tick.
 */
export class SimulationEngine {
  private phase: GamePhase = 'IDLE';
  private tick = 0;
  private gdp = 0;
  private gdpTarget: number;
  private revoltPressure = 0;
  private treasury = 0;
  private controls: EconomicControls;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private onTick: TickCallback | null = null;

  constructor(gdpTarget: number = DEFAULT_GDP_TARGET) {
    this.gdpTarget = gdpTarget;
    this.controls = {
      taxRate: 15,
      interestRate: 5,
      woodScarcity: 50,
      ironScarcity: 50,
      dataScarcity: 50,
    };
  }

  /** Register a callback for each simulation tick */
  public setTickCallback(callback: TickCallback): void {
    this.onTick = callback;
  }

  /** Start the simulation loop */
  public start(): void {
    if (this.phase === 'RUNNING') return;
    this.phase = 'RUNNING';
    this.intervalId = setInterval(() => this.update(), TICK_RATE_MS);
  }

  /** Pause the simulation */
  public pause(): void {
    this.phase = 'PAUSED';
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /** Update economic controls */
  public setControls(controls: Partial<EconomicControls>): void {
    this.controls = { ...this.controls, ...controls };
  }

  /** Core update loop — called each tick */
  private update(): void {
    this.tick += 1;

    // TODO: Run agent decisions, market trades, tax collection
    // TODO: Update GDP, revolt pressure, treasury

    if (this.revoltPressure >= REVOLT_THRESHOLD) {
      this.phase = 'REVOLT';
      this.pause();
    }

    if (this.gdp >= this.gdpTarget) {
      this.phase = 'COMPLETED';
      this.pause();
    }

    const snapshot = this.getSnapshot();
    this.onTick?.(snapshot);
  }

  /** Get the current game state snapshot */
  public getSnapshot(): GameStateSnapshot {
    return {
      tick: this.tick,
      phase: this.phase,
      agents: [],
      marketPrices: { wood: 10, iron: 25, data: 50 },
      controls: this.controls,
      gdp: this.gdp,
      gdpTarget: this.gdpTarget,
      revoltPressure: this.revoltPressure,
      treasury: this.treasury,
      events: [],
    };
  }
}
