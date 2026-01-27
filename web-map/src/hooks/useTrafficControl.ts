import { useState, useEffect, useCallback } from 'react';
import { UnitPosition, IncidentMarker, SystemMetrics, EnvironmentUpdate } from '../types/web';

// Dummy data to test without a server
export function useTrafficControl() {
  const [connected, setConnected] = useState(true);
  const [vehicles, setVehicles] = useState<UnitPosition[]>([
    { id: 'unit1', coordinates: [-84.3880, 33.7490], status: 'idle', type: 'mobile', lastUpdate: Date.now() },
    { id: 'unit2', coordinates: [-84.3900, 33.7500], status: 'en-route', type: 'mobile', lastUpdate: Date.now() },
  ]);
  const [alerts, setAlerts] = useState<IncidentMarker[]>([
    { id: 'alert1', coordinates: [-84.387, 33.748], type: 'construction', priority: 'medium', status: 'active', reportedAt: Date.now() }
  ]);
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    connectedDevices: { mobile: 2, tablet: 1, web: 1, test: 0 },
    serverUptime: 3600,
    activeIncidents: 1,
    resolvedIncidents: 0,
    lastUpdate: Date.now(),
    networkLatency: 42,
    messagesPerSecond: 12
  });
  const [speedZones, setSpeedZones] = useState<number[]>([25, 35, 45, 55]);

  const updateEnvironment = useCallback((update: EnvironmentUpdate) => {
    console.log('Environment updated:', update);
    if (update.speedLimit) setSpeedZones([update.speedLimit]);
    if (update.alerts) setAlerts(prev => [...prev, ...update.alerts.map((a, i) => ({ ...a, id: `alert-${Date.now()}-${i}` }))]);
  }, []);

  const createAlert = useCallback((alert: Omit<IncidentMarker, 'id' | 'reportedAt'>) => {
    const newAlert = { ...alert, id: `alert-${Date.now()}`, reportedAt: Date.now() };
    setAlerts(prev => [...prev, newAlert]);
  }, []);

  const updateSpeedLimit = useCallback((limit: number) => {
    setSpeedZones([limit]);
  }, []);

  return {
    connected,
    vehicles,
    systemMetrics,
    speedZones,
    alerts,
    updateEnvironment,
    createAlert,
    updateSpeedLimit
  };
}