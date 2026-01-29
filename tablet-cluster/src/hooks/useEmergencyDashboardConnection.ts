import { useState, useEffect, useCallback, useRef } from 'react';
import io, { Socket } from 'socket.io-client';
import { ClientType } from '../../shared-types';
import { SystemMetrics, UnitPosition, IncidentMarker } from '../types/web';

const SERVER_URL = 'http://192.168.1.23:3001';

export function useEmergencyDashboard() {
  const socketRef = useRef<Socket | null>(null);

  const [connected, setConnected] = useState(false);
  const [units, setUnits] = useState<UnitPosition[]>([]);
  const [incidents, setIncidents] = useState<IncidentMarker[]>([]);
  const [metrics, setMetrics] = useState<SystemMetrics>({
    connectedDevices: { mobile: 0, tablet: 0, web: 0, test: 0 },
    serverUptime: 0,
    activeIncidents: 0,
    resolvedIncidents: 0,
    lastUpdate: Date.now(),
  });

  // =========================
  // Connection
  // =========================
  useEffect(() => {
    const socket = io(SERVER_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('✅ Web admin connected');
      setConnected(true);
      socket.emit('register-client', 'web');
    });

    socket.on('disconnect', () => {
      console.log('❌ Web admin disconnected');
      setConnected(false);
    });

    socket.on('connect_error', err => {
      console.error('Connection error:', err);
      setConnected(false);
    });

    // =========================
    // Unified dashboard state (PHASE 5)
    // =========================
    socket.on('dashboard-update', (data) => {
      // Normalize incoming data
      const safeUnits: UnitPosition[] = Array.isArray(data?.units) ? data.units : [];
      const safeIncidents: IncidentMarker[] = Array.isArray(data?.incidents) ? data.incidents : [];
      const safeMetrics: SystemMetrics = data?.metrics ?? metrics;

      setUnits(safeUnits);
      setIncidents(safeIncidents);
      setMetrics(safeMetrics);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  // =========================
  // Actions
  // =========================
  const updateEnvironment = useCallback((update: Partial<any>) => {
    if (socketRef.current && connected) {
      socketRef.current.emit('environment-update', update);
    }
  }, [connected]);

  const assignUnit = useCallback((unitId: string, incidentId: string) => {
    if (socketRef.current && connected) {
      socketRef.current.emit('assign-unit', { unitId, incidentId });
    }
  }, [connected]);

  const resolveIncident = useCallback((incidentId: string) => {
    if (socketRef.current && connected) {
      socketRef.current.emit('resolve-incident', { incidentId });
    }
  }, [connected]);

  return {
    connected,
    units,
    incidents,
    metrics,
    updateEnvironment,
    assignUnit,
    resolveIncident,
  };
}