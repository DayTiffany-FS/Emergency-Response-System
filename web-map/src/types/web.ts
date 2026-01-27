// Import shared types
import { Incident, Unit } from '../../shared-types/emergencyDashboard';

// Unit position for map display
export interface UnitPosition {
  id: string;
  coordinates: [number, number]; // [longitude, latitude]
  status: Unit['status'];
  type: Unit['type'];
  lastUpdate: number;
}

// Map configuration
export interface MapConfig {
  center: [number, number];
  zoom: number;
  style: string;
}

// Incident markers
export interface IncidentMarker {
  id: string;
  coordinates: [number, number];
  type: Incident['type'];
  priority: Incident['priority'];
  status: Incident['status'];
  reportedAt: number;
}

// Admin dashboard metrics
export interface SystemMetrics {
  connectedDevices: {
    mobile: number;
    tablet: number;
    web: number;
    test: number;
  };
  serverUptime: number;
  activeIncidents: number;
  resolvedIncidents: number;
  lastUpdate: number;
}

// Admin dashboard props
export interface AdminDashboardProps {
  metrics: SystemMetrics;
  incidents: Incident[];
  units: Unit[];
  connectionStatus: boolean;
}

// Map component props
export interface MapComponentProps {
  units: UnitPosition[];
  incidents: IncidentMarker[];
  config: MapConfig;
  onMapClick: (x: number, y: number) => void;
}

// Control panel props (for creating incidents, assigning units, updating status)
export interface ControlPanelProps {
  onAssignUnit: (unitId: string, incidentId: string) => void;
  onResolveIncident: (incidentId: string) => void;
  onAddNote: (incidentId: string, note: string) => void;
  onSeverityChange: (incidentId: string, severity: Incident['priority']) => void;
  activeIncidents: Incident[];
  units: Unit[];
}