/**
 * Agent — an autonomous RL entity in the simulation.
 * Uses Q-table reinforcement learning to decide actions.
 * @module simulation/Agent
 */

import type { AgentState, AgentBehavior, GridPosition, ResourceBundle } from '@byzantine-market/shared/src/types';
import { AGENT_MAX_ENERGY, Q_LEARNING_RATE, Q_DISCOUNT_FACTOR, Q_EXPLORATION_RATE } from '@byzantine-market/shared/src/constants';

/** Possible actions an agent can take */
type AgentAction = 'HARVEST' | 'TRADE' | 'HOARD' | 'EVADE' | 'REST';

/**
 * Autonomous agent using Q-learning for decision making.
 */
export class Agent {
  public readonly id: string;
  private position: GridPosition;
  private resources: ResourceBundle;
  private energy: number;
  private behavior: AgentBehavior;
  private taxCompliance: number;
  private wealth: number;
  private qTable: Map<string, Map<AgentAction, number>>;

  constructor(id: string, startPosition: GridPosition) {
    this.id = id;
    this.position = startPosition;
    this.resources = { wood: 0, iron: 0, data: 0 };
    this.energy = AGENT_MAX_ENERGY;
    this.behavior = 'COMPLIANT';
    this.taxCompliance = 1.0;
    this.wealth = 0;
    this.qTable = new Map();
  }

  /** Get the current state of this agent */
  public getState(): AgentState {
    return {
      id: this.id,
      position: this.position,
      resources: this.resources,
      energy: this.energy,
      behavior: this.behavior,
      taxCompliance: this.taxCompliance,
      wealth: this.wealth,
    };
  }

  /**
   * Choose the next action using epsilon-greedy Q-learning.
   * @param stateKey - Discretized state key for Q-table lookup
   * @returns Selected action
   */
  public chooseAction(stateKey: string): AgentAction {
    const actions: AgentAction[] = ['HARVEST', 'TRADE', 'HOARD', 'EVADE', 'REST'];

    // Epsilon-greedy exploration
    if (Math.random() < Q_EXPLORATION_RATE) {
      return actions[Math.floor(Math.random() * actions.length)] as AgentAction;
    }

    // Exploit — pick best known action
    const stateActions = this.qTable.get(stateKey);
    if (!stateActions) {
      return actions[Math.floor(Math.random() * actions.length)] as AgentAction;
    }

    let bestAction: AgentAction = 'REST';
    let bestValue = -Infinity;
    for (const [action, value] of stateActions.entries()) {
      if (value > bestValue) {
        bestValue = value;
        bestAction = action;
      }
    }

    return bestAction;
  }

  /**
   * Update the Q-table based on reward feedback.
   * @param stateKey - State key
   * @param action - Action taken
   * @param reward - Reward received
   * @param nextStateKey - Next state key
   */
  public updateQValue(
    stateKey: string,
    action: AgentAction,
    reward: number,
    nextStateKey: string,
  ): void {
    if (!this.qTable.has(stateKey)) {
      this.qTable.set(stateKey, new Map());
    }
    const stateActions = this.qTable.get(stateKey)!;
    const currentQ = stateActions.get(action) ?? 0;

    // Max Q-value for next state
    let maxNextQ = 0;
    const nextStateActions = this.qTable.get(nextStateKey);
    if (nextStateActions) {
      for (const value of nextStateActions.values()) {
        if (value > maxNextQ) maxNextQ = value;
      }
    }

    // Q-learning update rule
    const newQ = currentQ + Q_LEARNING_RATE * (reward + Q_DISCOUNT_FACTOR * maxNextQ - currentQ);
    stateActions.set(action, newQ);
  }
}
