// types/emergencyDashboard.ts

// Incident/Resource types
export interface Incident {
  id: string;
  type: 'fire' | 'medical' | 'hazard';
  location: string;
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'resolved' | 'pending';
  reportedAt: number;
}

// Unit types
export interface Unit {
  id: string;
  type: 'ambulance' | 'firetruck' | 'police';
  status: 'available' | 'deployed' | 'offline';
  location: string;
  // Optional properties for the UI
  icon?: string;        // emoji or icon for display
  responding?: boolean; // for blinking indicator
}

// Status indicator props (for UnitStatusIndicator)
export interface UnitStatusIndicatorProps {
  active: boolean;
  type: 'info' | 'warning' | 'critical';
  icon: string;
  label: string;
  blinking?: boolean;
}

// Resource overview for the dashboard
export interface ResourceOverviewProps {
  totalUnits: number;
  available: number;
  deployed: number;
  criticalShortage: boolean;
  averageResponseTime: number; // minutes
}

// Panel props
export interface IncidentPanelProps {
  incidents: Incident[];
  units: Unit[];
}

// Dashboard state
export interface EmergencyDashboardState {
  connected: boolean;
  lastUpdate: number;
  incidents: Incident[];
  units: Unit[];
}