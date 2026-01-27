import { useState, useEffect, useCallback, useRef } from 'react';
import io, { Socket } from 'socket.io-client';
import { Incident, Unit, EnvironmentUpdate } from '../../shared-types/emergencyDashboard';
import { SystemMetrics, UnitPosition, IncidentMarker } from '../types/web';

// 🔧 Replace with your server URL
const SERVER_URL = 'http://192.168.1.5:3001';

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
    });

    // =========================
    // Unit updates
    // =========================
    socket.on('unit-update', (unit: Unit) => {
      setUnits(prev => {
        const index = prev.findIndex(u => u.id === unit.id);

        const updated: UnitPosition = {
          id: unit.id,
          coordinates: unit.coordinates,
          status: unit.status,
          type: unit.type,
          lastUpdate: Date.now(),
        };

        if (index === -1) {
          return [...prev, updated];
        }

        return prev.map((u, i) => (i === index ? updated : u));
      });
    });

    // =========================
    // Incident updates
    // =========================
    socket.on('incident-update', (incident: Incident) => {
      setIncidents(prev => {
        const index = prev.findIndex(i => i.id === incident.id);

        const updated: IncidentMarker = {
          id: incident.id,
          coordinates: incident.coordinates,
          type: incident.type,
          priority: incident.priority,
          status: incident.status,
          reportedAt: incident.reportedAt,
        };

        if (index === -1) {
          return [...prev, updated];
        }

        return prev.map((i, idx) => (idx === index ? updated : i));
      });
    });

    // =========================
    // Metrics updates
    // =========================
    socket.on('metrics-update', (data: SystemMetrics) => {
      setMetrics(data);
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