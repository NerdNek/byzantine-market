/**
 * WebSocket connection hook for real-time game state updates.
 * @module hooks/useSocket
 */

import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../stores/gameStore';
import type { WSMessage, GameStateSnapshot } from '../types';
import { WS_RECONNECT_DELAY_MS, WS_MAX_RECONNECT_ATTEMPTS } from '@byzantine-market/shared/src/constants';

/** WebSocket endpoint relative to current host */
const WS_URL = `ws://${window.location.hostname}:3001/ws`;

/**
 * Hook that manages the WebSocket connection lifecycle.
 * Automatically reconnects on disconnect with exponential backoff.
 * @returns Object with send function and connection status
 */
export function useSocket(): {
  send: (message: WSMessage) => void;
} {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectCountRef = useRef<number>(0);
  const setConnectionStatus = useGameStore((state) => state.setConnectionStatus);
  const applySnapshot = useGameStore((state) => state.applySnapshot);

  const connect = useCallback((): void => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    setConnectionStatus('CONNECTING');
    const ws = new WebSocket(WS_URL);

    ws.onopen = (): void => {
      setConnectionStatus('CONNECTED');
      reconnectCountRef.current = 0;
    };

    ws.onmessage = (event: MessageEvent): void => {
      const message = JSON.parse(String(event.data)) as WSMessage;
      if (message.type === 'STATE_UPDATE') {
        applySnapshot(message.payload as GameStateSnapshot);
      }
    };

    ws.onclose = (): void => {
      setConnectionStatus('DISCONNECTED');
      if (reconnectCountRef.current < WS_MAX_RECONNECT_ATTEMPTS) {
        reconnectCountRef.current += 1;
        setTimeout(connect, WS_RECONNECT_DELAY_MS);
      }
    };

    ws.onerror = (): void => {
      setConnectionStatus('ERROR');
    };

    wsRef.current = ws;
  }, [setConnectionStatus, applySnapshot]);

  useEffect(() => {
    connect();
    return (): void => {
      wsRef.current?.close();
    };
  }, [connect]);

  const send = useCallback((message: WSMessage): void => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    }
  }, []);

  return { send };
}
