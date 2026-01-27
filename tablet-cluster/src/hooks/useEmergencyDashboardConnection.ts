import { useState, useEffect, useCallback, useRef } from 'react';
import io, { Socket } from 'socket.io-client';
import {
  IncidentState,
  ActionInput,
  ClientType
} from '../../shared-types/index'; // your shared types

// Replace with your actual server IP/port
const SERVER_URL = 'http://192.168.1.5:3001';

// Types for web state
export interface Unit {
  id: string;
  type: string;
  status: 'available' | 'deployed';
  location: string;
  lastUpdate: number;
}

export interface Incident {
  id: string;
  type: string;
  status: 'pending' | 'active' | 'resolved';
  location: string;
  reportedAt: number;
  priority: 'low' | 'medium' | 'high';
}

export interface SystemMetrics {
  connectedDevices: Record<ClientType, number>;
  serverUptime: number;
  activeIncidents: number;
  resolvedIncidents: number;
  lastUpdate: number;
}

export function useEmergencyDashboard() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);

  const [units, setUnits] = useState<Unit[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [metrics, setMetrics] = useState<SystemMetrics>({
    connectedDevices: { mobile: 0, tablet: 0, web: 0, test: 0 },
    serverUptime: 0,
    activeIncidents: 0,
    resolvedIncidents: 0,
    lastUpdate: Date.now(),
  });

  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const s = io(SERVER_URL, { transports: ['websocket', 'polling'] });

    s.on('connect', () => {
      console.log('✅ Web admin connected');
      setConnected(true);
      s.emit('register-client', 'web');
    });

    s.on('disconnect', () => {
      console.log('❌ Web admin disconnected');
      setConnected(false);
    });

    s.on('incident-update', (data: IncidentState) => {
      // Update incidents from server data
      const updatedIncidents: Incident[] = data.responders.map(r => ({
        id: r.id,
        type: r.role,
        status: r.status === 'idle' ? 'pending' : 'active',
        location: `(${r.x.toFixed(0)}, ${r.y.toFixed(0)})`,
        reportedAt: Date.now(),
        priority: 'high',
      }));

      // Update units from server resources
      const updatedUnits: Unit[] = [
        {
          id: 'ambulance',
          type: 'ambulance',
          status: data.resources.ambulances > 0 ? 'available' : 'deployed',
          location: 'Station A',
          lastUpdate: Date.now(),
        },
        {
          id: 'fire',
          type: 'firetruck',
          status: data.resources.fireTrucks > 0 ? 'available' : 'deployed',
          location: 'Station B',
          lastUpdate: Date.now(),
        },
        {
          id: 'police',
          type: 'police',
          status: data.resources.policeUnits > 0 ? 'available' : 'deployed',
          location: 'Station C',
          lastUpdate: Date.now(),
        }
      ];

      setIncidents(updatedIncidents);
      setUnits(updatedUnits);

      setMetrics(prev => ({
        ...prev,
        activeIncidents: updatedIncidents.filter(i => i.status === 'active').length,
        resolvedIncidents: updatedIncidents.filter(i => i.status === 'resolved').length,
        lastUpdate: data.timestamp
      }));
    });

    s.on('connect_error', (err) => {
      console.error('Connection error:', err);
      setConnected(false);
    });

    setSocket(s);
    socketRef.current = s;

    return () => {
      s.disconnect();
    };
  }, []);

  // Web admin functions
  const updateEnvironment = useCallback((update: Partial<IncidentState['environment']>) => {
    if (socket && connected) {
      socket.emit('environment-update', update);
    }
  }, [socket, connected]);

  const assignUnit = useCallback((unitId: string, incidentId: string) => {
    if (socket && connected) {
      socket.emit('assign-unit', { unitId, incidentId });
    }
  }, [socket, connected]);

  const resolveIncident = useCallback((incidentId: string) => {
    if (socket && connected) {
      socket.emit('resolve-incident', { incidentId });
    }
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