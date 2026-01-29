import { useState, useEffect, useCallback, useRef } from 'react';
import io, { Socket } from 'socket.io-client';
import { Incident, Unit, EnvironmentUpdate } from '../../shared-types/emergencyDashboard';
import { SystemMetrics, UnitPosition, IncidentMarker } from '../types/web';

const SERVER_URL = 'http://192.168.1.23:3001';

const FALLBACK_COORDS: [number, number] = [33.7490, -84.3880]; // Atlanta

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
    // Unit updates (SAFE)
    // =========================
    socket.on('unit-update', (unit: Unit) => {
      const safeCoordinates =
        Array.isArray(unit.coordinates) && unit.coordinates.length === 2
          ? unit.coordinates
          : FALLBACK_COORDS;

      const updated: UnitPosition = {
        id: unit.id,
        coordinates: safeCoordinates,
        status: unit.status ?? 'offline',
        type: unit.type ?? 'unknown',
        lastUpdate: Date.now(),
      };

      setUnits(prev => {
        const index = prev.findIndex(u => u.id === unit.id);
        if (index === -1) return [...prev, updated];
        return prev.map((u, i) => (i === index ? updated : u));
      });
    });

    // =========================
    // Incident updates (SAFE)
    // =========================
    socket.on('incident-update', (incident: Incident) => {
      const safeCoordinates =
        Array.isArray(incident.coordinates) && incident.coordinates.length === 2
          ? incident.coordinates
          : FALLBACK_COORDS;

      const updated: IncidentMarker = {
        id: incident.id,
        coordinates: safeCoordinates,
        type: incident.type ?? 'unknown',
        priority: incident.priority ?? 'medium',
        status: incident.status ?? 'pending',
        reportedAt: incident.reportedAt ?? Date.now(),
      };

      setIncidents(prev => {
        const index = prev.findIndex(i => i.id === incident.id);
        if (index === -1) return [...prev, updated];
        return prev.map((i, idx) => (idx === index ? updated : i));
      });
    });

    // =========================
    // Metrics updates
    // =========================
    socket.on('metrics-update', (data: SystemMetrics) => {
      setMetrics({
        ...data,
        lastUpdate: data.lastUpdate ?? Date.now(),
      });
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  // =========================
  // Actions
  // =========================
  const updateEnvironment = useCallback((update: EnvironmentUpdate) => {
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