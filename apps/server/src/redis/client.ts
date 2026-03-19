/**
 * Redis client configuration for agent state persistence.
 * @module redis/client
 */

import Redis from 'ioredis';
import { DEFAULT_REDIS_URL } from '@byzantine-market/shared/src/constants';

const REDIS_URL = process.env['REDIS_URL'] || DEFAULT_REDIS_URL;

/**
 * Create and return a Redis client instance.
 * @returns Configured Redis client
 */
export function createRedisClient(): Redis {
  const client = new Redis(REDIS_URL, {
    maxRetriesPerRequest: 3,
    retryStrategy(times: number): number | null {
      if (times > 3) return null;
      return Math.min(times * 200, 2000);
    },
  });

  client.on('connect', () => {
    console.log('[REDIS] Connected to', REDIS_URL);
  });

  client.on('error', (err: Error) => {
    console.error('[REDIS] Connection error:', err.message);
  });

  return client;
}
