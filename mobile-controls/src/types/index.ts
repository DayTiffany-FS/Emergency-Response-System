// Mobile client types for Emergency Response
import { IncidentState, ActionInput, ClientType } from '../../../shared-types';

// Map/Responder component props
export interface ResponderMapProps {
  responders: IncidentState['responders'];
  onSelectResponder?: (id: string) => void;
}

// Control panel props
export interface ControlPanelProps {
  onAction: (action: ActionInput) => void;
  incidentState: IncidentState;
}

// Custom hook return type
export interface IncidentConnection {
  socket: any;
  connected: boolean;
  incidentState: IncidentState;
  sendAction: (action: ActionInput) => void;
}

// App state
export interface AppState {
  connected: boolean;
  incidentState: IncidentState;
  connectionError?: string;
}