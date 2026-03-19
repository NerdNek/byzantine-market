/**
 * Health check routes.
 * @module routes/health
 */

import type { FastifyInstance } from 'fastify';

/**
 * Register health check endpoints.
 * @param server - Fastify instance
 */
export async function healthRoutes(server: FastifyInstance): Promise<void> {
  server.get('/health', async () => {
    return { status: 'OK', timestamp: Date.now() };
  });
}
