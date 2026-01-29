// src/hooks/useIncidentConnection.ts
import { useState, useEffect, useRef } from 'react';
import io, { Socket } from 'socket.io-client';
import { IncidentState, ActionInput, ClientType } from '../../shared-types';
import { IncidentConnection } from '../types';

// Replace with your actual server IP
const SERVER_URL = 'http://192.168.1.23:3001';

export function useIncidentConnection(): IncidentConnection {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [incidentState, setIncidentState] = useState<IncidentState>({
    responders: [],
    resources: { ambulances: 0, fireTrucks: 0, policeUnits: 0 },
    status: { severity: 1, active: false, resolved: false, notes: [] },
    environment: { weather: '', hazards: [], alerts: [] },
    timestamp: Date.now()
  });

  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const newSocket = io(SERVER_URL, { transports: ['websocket', 'polling'] });

    newSocket.on('connect', () => {
      console.log('Connected to Emergency Response server');
      setConnected(true);
      newSocket.emit('register-client', 'mobile' as ClientType);
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setConnected(false);
    });

    newSocket.on('incident-update', (data: IncidentState) => {
      setIncidentState(data);
    });

    newSocket.on('connect_error', (error) => {
      console.log('Connection error:', error);
      setConnected(false);
    });

    setSocket(newSocket);
    socketRef.current = newSocket;

    return () => newSocket.close();
  }, []);

  const sendAction = (action: ActionInput) => {
    if (socket && connected) {
      socket.emit('action-input', action);
    }
  };

  return { socket, connected, incidentState, sendAction };
}