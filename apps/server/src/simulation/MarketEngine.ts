/**
 * MarketEngine — manages resource pricing and trade execution.
 * Uses supply/demand to dynamically adjust prices.
 * @module simulation/MarketEngine
 */

import type { MarketPrices, ResourceType } from '@byzantine-market/shared/src/types';
import { BASE_PRICE_WOOD, BASE_PRICE_IRON, BASE_PRICE_DATA } from '@byzantine-market/shared/src/constants';

/**
 * Market engine that adjusts prices based on supply and demand.
 */
export class MarketEngine {
  private prices: MarketPrices;
  private supply: Record<ResourceType, number>;
  private demand: Record<ResourceType, number>;

  constructor() {
    this.prices = {
      wood: BASE_PRICE_WOOD,
      iron: BASE_PRICE_IRON,
      data: BASE_PRICE_DATA,
    };
    this.supply = { WOOD: 100, IRON: 50, DATA: 25 };
    this.demand = { WOOD: 50, IRON: 50, DATA: 50 };
  }

  /** Get current market prices */
  public getPrices(): MarketPrices {
    return { ...this.prices };
  }

  /**
   * Update prices based on supply and demand dynamics.
   * Pure calculation — no side effects on external state.
   */
  public updatePrices(): void {
    this.prices = {
      wood: this.calculatePrice(BASE_PRICE_WOOD, this.supply.WOOD, this.demand.WOOD),
      iron: this.calculatePrice(BASE_PRICE_IRON, this.supply.IRON, this.demand.IRON),
      data: this.calculatePrice(BASE_PRICE_DATA, this.supply.DATA, this.demand.DATA),
    };
  }

  /**
   * Calculate price based on base price and supply/demand ratio.
   * @param basePrice - Base resource price
   * @param supply - Current supply level
   * @param demand - Current demand level
   * @returns Adjusted price
   */
  private calculatePrice(basePrice: number, supply: number, demand: number): number {
    if (supply === 0) return basePrice * 10; // Extreme scarcity
    const ratio = demand / supply;
    return Math.max(1, basePrice * ratio);
  }

  /** Record a supply event (harvesting) */
  public addSupply(resource: ResourceType, amount: number): void {
    this.supply[resource] += amount;
  }

  /** Record a demand event (trading) */
  public addDemand(resource: ResourceType, amount: number): void {
    this.demand[resource] += amount;
  }
}
