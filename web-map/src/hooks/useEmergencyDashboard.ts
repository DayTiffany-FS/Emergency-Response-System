import { useState, useEffect, useCallback, useRef } from 'react';
import io, { Socket } from 'socket.io-client';
import { Incident, Unit, EnvironmentUpdate } from '../../shared-types/emergencyDashboard';
import { SystemMetrics, UnitPosition, IncidentMarker, MapConfig } from '../types/web';

// Replace with your server URL
const SERVER_URL = 'http://192.168.1.5:3001';

export function useEmergencyDashboard() {
  const [socket, setSocket] = useState<Socket | null>(null);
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

  const latencyStartRef = useRef<number>(0);

  useEffect(() => {
    const newSocket = io(SERVER_URL, { transports: ['websocket', 'polling'] });

    newSocket.on('connect', () => {
      console.log('Web admin connected');
      setConnected(true);
      newSocket.emit('register-client', 'web');
    });

    newSocket.on('disconnect', () => setConnected(false));

    // Receive updates from server
    newSocket.on('unit-update', (unit: Unit) => {
      setUnits(prev => {
        const index = prev.findIndex(u => u.id === unit.id);
        const newUnit: UnitPosition = {
          id: unit.id,
          coordinates: unit.coordinates,
          status: unit.status,
          type: unit.type,
          lastUpdate: Date.now()
        };
        if (index >= 0) prev[index] = newUnit;
        else prev.push(newUnit);
        return [...prev];
      });
    });

    newSocket.on('incident-update', (incident: Incident) => {
      setIncidents(prev => {
        const index = prev.findIndex(i => i.id === incident.id);
        const newIncident: IncidentMarker = {
          id: incident.id,
          coordinates: incident.coordinates,
          type: incident.type,
          priority: incident.priority,
          status: incident.status,
          reportedAt: incident.reportedAt
        };
        if (index >= 0) prev[index] = newIncident;
        else prev.push(newIncident);
        return [...prev];
      });
    });

    newSocket.on('metrics-update', (data: SystemMetrics) => setMetrics(data));

    newSocket.on('connect_error', (err) => console.error('Connection error:', err));

    setSocket(newSocket);

    return () => { newSocket.close(); };
  }, []);

  const updateEnvironment = useCallback((update: EnvironmentUpdate) => {
    if (socket && connected) socket.emit('environment-update', update);
  }, [socket, connected]);

  const assignUnit = useCallback((unitId: string, incidentId: string) => {
    if (socket && connected) socket.emit('assign-unit', { unitId, incidentId });
  }, [socket, connected]);

  const resolveIncident = useCallback((incidentId: string) => {
    if (socket && connected) socket.emit('resolve-incident', { incidentId });
  }, [socket, connected]);

  return {
    socket,
    connected,
    units,
    incidents,
    metrics,
    updateEnvironment,
    assignUnit,
    resolveIncident,
  };
}