export interface ResponderLocation {
  id: string;
  role: 'medic' | 'fire' | 'police';
  x: number;
  y: number;
  status: 'idle' | 'enroute' | 'onScene' | 'transporting';
}

export interface IncidentResources {
  ambulances: number;
  fireTrucks: number;
  policeUnits: number;
}

export interface IncidentStatus {
  severity: 1 | 2 | 3 | 4 | 5;
  active: boolean;
  resolved: boolean;
  notes: string[];
}

export interface IncidentEnvironment {
  weather: string;
  hazards: string[];
  alerts: string[];
}

export interface IncidentState {
  responders: ResponderLocation[];
  resources: IncidentResources;
  status: IncidentStatus;
  environment: IncidentEnvironment;
  timestamp: number;
}

export interface ActionInput {
  type:
    | 'moveResponder'
    | 'assignResponder'
    | 'resolveIncident'
    | 'addNote'
    | 'setSeverity';
  payload: unknown; 
}

export type ClientType = 'mobile' | 'tablet' | 'web' | 'test';