/**
 * WebSocket connection hook for real-time game state updates.
 * @module hooks/useSocket
 */

import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../stores/gameStore';
import type { WsMessageType, GameState } from '@byzantine-market/shared/src/types';

/** WebSocket endpoint */
const WS_URL = `ws://${window.location.hostname}:3001/ws`;

/** Reconnect delay in ms */
const RECONNECT_DELAY = 2000;

/** Max reconnect attempts */
const MAX_RECONNECTS = 10;

/**
 * Manages WebSocket lifecycle with auto-reconnect.
 * @returns send function to push messages to the server
 */
export function useSocket(): {
  send: (message: WsMessageType) => void;
} {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectCountRef = useRef<number>(0);
  const setConnectionStatus = useGameStore((s) => s.setConnectionStatus);
  const setGameState = useGameStore((s) => s.setGameState);

  const connect = useCallback((): void => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    setConnectionStatus('CONNECTING');
    const ws = new WebSocket(WS_URL);

    ws.onopen = (): void => {
      setConnectionStatus('CONNECTED');
      reconnectCountRef.current = 0;
    };

    ws.onmessage = (event: MessageEvent): void => {
      const message = JSON.parse(String(event.data)) as WsMessageType;
      if (message.type === 'state_update') {
        setGameState(message.payload as GameState);
      }
    };

    ws.onclose = (): void => {
      setConnectionStatus('DISCONNECTED');
      if (reconnectCountRef.current < MAX_RECONNECTS) {
        reconnectCountRef.current += 1;
        setTimeout(connect, RECONNECT_DELAY);
      }
    };

    ws.onerror = (): void => {
      setConnectionStatus('ERROR');
    };

    wsRef.current = ws;
  }, [setConnectionStatus, setGameState]);

  useEffect(() => {
    connect();
    return (): void => {
      wsRef.current?.close();
    };
  }, [connect]);

  const send = useCallback((message: WsMessageType): void => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    }
  }, []);

  return { send };
}
