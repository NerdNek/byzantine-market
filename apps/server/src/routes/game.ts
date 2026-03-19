/**
 * Game API routes — state queries and control mutations.
 * @module routes/game
 */

import type { FastifyInstance } from 'fastify';

/**
 * Register game-related API endpoints.
 * @param server - Fastify instance
 */
export async function gameRoutes(server: FastifyInstance): Promise<void> {
  /** Get current game state snapshot */
  server.get('/state', async () => {
    // TODO: Return current simulation state
    return { message: 'GAME_STATE_ENDPOINT_READY' };
  });

  /** Update economic controls */
  server.post('/controls', async (request) => {
    // TODO: Apply control changes to simulation
    const body = request.body;
    return { message: 'CONTROLS_UPDATED', payload: body };
  });

  /** Start a scenario */
  server.post('/scenario/start', async (request) => {
    // TODO: Initialize and start a scenario
    const body = request.body;
    return { message: 'SCENARIO_INITIATED', payload: body };
  });
}
