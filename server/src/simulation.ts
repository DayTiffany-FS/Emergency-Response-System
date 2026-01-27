import { incidentState } from "./state";

export function runSimulation() {
  incidentState.responders.forEach(r => {
    if (r.status === 'enroute') {
      r.x += Math.random();
      r.y += Math.random();
    }
  });

  if (incidentState.status.active && !incidentState.status.resolved) {
    if (
      Math.random() < 0.01 &&
      !incidentState.environment.alerts.includes('Situation escalating')
    ) {
      incidentState.environment.alerts.push('Situation escalating');
    }
  }

  incidentState.timestamp = Date.now();
}