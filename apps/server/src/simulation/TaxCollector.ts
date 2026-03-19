/**
 * TaxCollector — manages tax collection and revolt pressure.
 * Calculates taxes owed, tracks evasion, and updates revolt pressure.
 * @module simulation/TaxCollector
 */

import type { AgentState } from '@byzantine-market/shared/src/types';

/** Tax collection result for a single agent */
interface TaxResult {
  readonly agentId: string;
  readonly taxOwed: number;
  readonly taxPaid: number;
  readonly evaded: boolean;
}

/**
 * Handles tax collection from agents and revolt pressure management.
 */
export class TaxCollector {
  private revoltPressure = 0;
  private totalTaxesCollected = 0;

  /**
   * Calculate and collect taxes from an agent.
   * @param agent - Agent state
   * @param taxRate - Current tax rate percentage (0-100)
   * @returns Tax collection result
   */
  public collectTax(agent: AgentState, taxRate: number): TaxResult {
    const taxOwed = agent.wealth * (taxRate / 100);
    const taxPaid = taxOwed * agent.taxCompliance;
    const evaded = agent.taxCompliance < 1.0;

    this.totalTaxesCollected += taxPaid;

    // Tax evasion increases revolt pressure slightly
    if (evaded) {
      this.revoltPressure += 0.1;
    }

    return { agentId: agent.id, taxOwed, taxPaid, evaded };
  }

  /**
   * Update revolt pressure based on current economic state.
   * High taxes increase revolt pressure; fair taxes decrease it.
   * @param taxRate - Current tax rate
   * @param agentCount - Number of active agents
   */
  public updateRevoltPressure(taxRate: number, agentCount: number): void {
    // High taxes increase pressure
    const taxPressure = taxRate > 50 ? (taxRate - 50) * 0.02 : 0;
    // Large populations amplify pressure
    const populationFactor = agentCount > 100 ? 0.01 : 0;

    this.revoltPressure = Math.max(0, Math.min(100,
      this.revoltPressure + taxPressure + populationFactor - 0.05,
    ));
  }

  /** Get the current revolt pressure (0-100) */
  public getRevoltPressure(): number {
    return this.revoltPressure;
  }

  /** Get total taxes collected this session */
  public getTotalTaxes(): number {
    return this.totalTaxesCollected;
  }

  /** Reset collector state */
  public reset(): void {
    this.revoltPressure = 0;
    this.totalTaxesCollected = 0;
  }
}
