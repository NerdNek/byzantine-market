/**
 * WebSocket handler for real-time game state broadcasting.
 * @module websocket/GameSocket
 */

import type { FastifyInstance } from 'fastify';
import type { WSMessage, GameStateSnapshot } from '@byzantine-market/shared/src/types';

/**
 * Register WebSocket handler for game state updates.
 * @param server - Fastify instance with websocket plugin
 */
export async function registerGameSocket(server: FastifyInstance): Promise<void> {
  server.get('/ws', { websocket: true }, (connection) => {
    server.log.info('Client connected via WebSocket');

    connection.socket.on('message', (rawMessage: Buffer) => {
      const message = JSON.parse(rawMessage.toString()) as WSMessage;
      server.log.info(`Received WS message: ${message.type}`);

      // TODO: Handle incoming control changes and commands
    });

    connection.socket.on('close', () => {
      server.log.info('Client disconnected from WebSocket');
    });

    // Send initial state on connect
    const initialMessage: WSMessage<GameStateSnapshot> = {
      type: 'STATE_UPDATE',
      payload: {
        tick: 0,
        phase: 'IDLE',
        agents: [],
        marketPrices: { wood: 10, iron: 25, data: 50 },
        controls: {
          taxRate: 15,
          interestRate: 5,
          woodScarcity: 50,
          ironScarcity: 50,
          dataScarcity: 50,
        },
        gdp: 0,
        gdpTarget: 10000,
        revoltPressure: 0,
        treasury: 0,
        events: [],
      },
      timestamp: Date.now(),
    };

    connection.socket.send(JSON.stringify(initialMessage));
  });
}
