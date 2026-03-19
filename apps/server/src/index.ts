/**
 * Server entry point — Fastify application with WebSocket support.
 * @module index
 */

import Fastify from 'fastify';
import cors from '@fastify/cors';
import { healthRoutes } from './routes/health';
import { gameRoutes } from './routes/game';
import { DEFAULT_PORT } from '@byzantine-market/shared/src/constants';

const PORT = Number(process.env['PORT']) || DEFAULT_PORT;

/**
 * Build and start the Fastify server.
 */
async function main(): Promise<void> {
  const server = Fastify({ logger: true });

  await server.register(cors, {
    origin: process.env['CLIENT_URL'] || 'http://localhost:5173',
  });

  await server.register(healthRoutes);
  await server.register(gameRoutes, { prefix: '/api/game' });

  await server.listen({ port: PORT, host: '0.0.0.0' });
  server.log.info(`Byzantine Market server running on port ${PORT}`);
}

main().catch((err: unknown) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
