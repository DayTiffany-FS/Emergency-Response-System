import { IncidentState } from "../../shared-types";

export const incidentState: IncidentState = {
  responders: [
    {
      id: 'responder-1',
      role: 'medic',
      x: 50,
      y: 50,
      status: 'idle'
    }
  ],
  resources: {
    ambulances: 3,
    fireTrucks: 2,
    policeUnits: 4
  },
  status: {
    severity: 2,
    active: true,
    resolved: false,
    notes: []
  },
  environment: {
    weather: 'clear',
    hazards: [],
    alerts: []
  },
  timestamp: Date.now()
};