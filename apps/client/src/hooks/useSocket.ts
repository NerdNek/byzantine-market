/**
 * WebSocket connection hook with exponential backoff reconnection.
 * Dispatches incoming messages to Zustand store.
 * @module hooks/useSocket
 */

import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../stores/gameStore';
import type { ConnectionStatus } from '../stores/gameStore';
import type { WsMessageType, PlayerPolicy } from '@byzantine-market/shared/src/types';

/** Default WebSocket URL */
const DEFAULT_WS_URL = `ws://${window.location.hostname}:3001/ws`;

/** Read WS URL from env or fallback */
const WS_URL: string = import.meta.env.VITE_WS_URL ?? DEFAULT_WS_URL;

/** Reconnect config */
const INITIAL_BACKOFF_MS = 1000;
const MAX_BACKOFF_MS = 30000;
const BACKOFF_MULTIPLIER = 2;

/** Policy debounce delay */
const POLICY_DEBOUNCE_MS = 200;

/**
 * Manages WebSocket lifecycle with exponential backoff reconnection.
 * @returns Connection status and sendMessage function
 */
export function useSocket(): {
  readonly status: ConnectionStatus;
  readonly sendMessage: (message: WsMessageType) => void;
} {
  const wsRef = useRef<WebSocket | null>(null);
  const backoffRef = useRef<number>(INITIAL_BACKOFF_MS);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const policyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef<boolean>(true);

  const setConnectionStatus = useGameStore((s) => s.setConnectionStatus);
  const applyStateUpdate = useGameStore((s) => s.applyStateUpdate);
  const appendLog = useGameStore((s) => s.appendLog);
  const connectionStatus = useGameStore((s) => s.connectionStatus);

  /** Connect to WebSocket server */
  const connect = useCallback((): void => {
    if (!mountedRef.current) return;
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    try {
      setConnectionStatus('connecting');
      const ws = new WebSocket(WS_URL);

      ws.onopen = (): void => {
        if (!mountedRef.current) { ws.close(); return; }
        setConnectionStatus('connected');
        backoffRef.current = INITIAL_BACKOFF_MS;

        // Send current local policy as initial state
        const currentPolicy = useGameStore.getState().localPolicy;
        ws.send(JSON.stringify({
          type: 'policy_update',
          payload: currentPolicy,
        } satisfies WsMessageType));
      };

      ws.onmessage = (event: MessageEvent): void => {
        if (!mountedRef.current) return;
        try {
          const message = JSON.parse(String(event.data)) as WsMessageType;
          switch (message.type) {
            case 'state_update':
              applyStateUpdate(message.payload);
              break;
            case 'log_event':
              appendLog(message.payload);
              break;
            case 'game_over':
              appendLog({
                tick: useGameStore.getState().gameState?.tick ?? 0,
                message: message.payload.status === 'won'
                  ? `VICTORY — Final GDP: ₿${message.payload.finalGdp.toLocaleString()}`
                  : 'REVOLUTION — Market collapse. Simulation terminated.',
                severity: message.payload.status === 'won' ? 'good' : 'danger',
              });
              break;
            case 'policy_update':
              // Server acknowledged policy — already synced via state_update
              break;
          }
        } catch {
          // Ignore malformed messages
        }
      };

      ws.onclose = (): void => {
        if (!mountedRef.current) return;
        setConnectionStatus('disconnected');
        wsRef.current = null;
        scheduleReconnect();
      };

      ws.onerror = (): void => {
        if (!mountedRef.current) return;
        setConnectionStatus('error');
      };

      wsRef.current = ws;
    } catch {
      setConnectionStatus('error');
      scheduleReconnect();
    }
  }, [setConnectionStatus, applyStateUpdate, appendLog]);

  /** Schedule reconnection with exponential backoff */
  const scheduleReconnect = useCallback((): void => {
    if (!mountedRef.current) return;
    if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);

    reconnectTimerRef.current = setTimeout(() => {
      connect();
      backoffRef.current = Math.min(backoffRef.current * BACKOFF_MULTIPLIER, MAX_BACKOFF_MS);
    }, backoffRef.current);
  }, [connect]);

  /** Send a raw message over WebSocket */
  const sendMessage = useCallback((message: WsMessageType): void => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    }
  }, []);

  /** Send policy update with debounce */
  const sendPolicyDebounced = useCallback((policy: PlayerPolicy): void => {
    if (policyTimerRef.current) clearTimeout(policyTimerRef.current);
    policyTimerRef.current = setTimeout(() => {
      sendMessage({ type: 'policy_update', payload: policy });
    }, POLICY_DEBOUNCE_MS);
  }, [sendMessage]);

  // Connect on mount, cleanup on unmount
  useEffect(() => {
    mountedRef.current = true;
    connect();

    return (): void => {
      mountedRef.current = false;
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      if (policyTimerRef.current) clearTimeout(policyTimerRef.current);
      wsRef.current?.close();
      wsRef.current = null;
    };
  }, [connect]);

  // Subscribe to policy changes and debounce-send
  useEffect(() => {
    const unsub = useGameStore.subscribe(
      (state, prevState) => {
        if (state.localPolicy !== prevState.localPolicy) {
          sendPolicyDebounced(state.localPolicy);
        }
      },
    );
    return unsub;
  }, [sendPolicyDebounced]);

  return { status: connectionStatus, sendMessage };
}
