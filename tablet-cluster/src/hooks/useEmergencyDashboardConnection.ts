import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import {
  Incident,
  Unit,
  EmergencyDashboardState
} from '../types/emergencyDashboard';

const SERVER_URL = 'http://192.168.1.23:3001';

export function useEmergencyDashboardConnection(): EmergencyDashboardState {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [state, setState] = useState<EmergencyDashboardState>({
    connected: false,
    lastUpdate: 0,
    incidents: [],
    units: []
  });

  useEffect(() => {
    console.log('🔌 Connecting to emergency server...');

    const s = io(SERVER_URL, {
      transports: ['websocket'],
    });

    s.on('connect', () => {
      console.log('✅ Connected to emergency server');
      s.emit('register-client', 'tablet'); // 👈 tablet dashboard
      setState(prev => ({ ...prev, connected: true }));
    });

    s.on('incident-update', (data) => {
      setState({
        connected: true,
        lastUpdate: data.timestamp,
        incidents: data.responders.map((r) => ({
          id: r.id,
          type: 'medical',
          location: `(${r.x.toFixed(0)}, ${r.y.toFixed(0)})`,
          priority: 'high',
          status: r.status === 'idle' ? 'pending' : 'active',
          reportedAt: Date.now()
        })),
        units: [
          {
            id: 'ambulance',
            type: 'ambulance',
            status: data.resources.ambulances > 0 ? 'available' : 'deployed',
            location: 'Station A'
          },
          {
            id: 'fire',
            type: 'firetruck',
            status: data.resources.fireTrucks > 0 ? 'available' : 'deployed',
            location: 'Station B'
          },
          {
            id: 'police',
            type: 'police',
            status: data.resources.policeUnits > 0 ? 'available' : 'deployed',
            location: 'Station C'
          }
        ]
      });
    });

    s.on('disconnect', () => {
      console.log('❌ Disconnected from server');
      setState(prev => ({ ...prev, connected: false }));
    });

    setSocket(s);

    return () => {
      s.disconnect();
    };
  }, []);

  return state;
}