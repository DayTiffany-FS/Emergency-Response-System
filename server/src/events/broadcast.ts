import { incidentState } from "../state";

export function buildClientPayload() {
  return {
    incidents: incidentState.responders.map(r => ({
      id: r.id,
      type: r.role,
      status: r.status === "idle" ? "resolved" : "active",
      priority: "high",
      coordinates: [r.y, r.x], // lat, lng
      reportedAt: Date.now()
    })),
    units: [
      {
        id: "ambulance",
        type: "ambulance",
        status: incidentState.resources.ambulances > 0 ? "available" : "deployed",
        coordinates: [33.7490, -84.3880],
        lastUpdate: Date.now()
      },
      {
        id: "fire",
        type: "firetruck",
        status: incidentState.resources.fireTrucks > 0 ? "available" : "deployed",
        coordinates: [33.75, -84.39],
        lastUpdate: Date.now()
      },
      {
        id: "police",
        type: "police",
        status: incidentState.resources.policeUnits > 0 ? "available" : "deployed",
        coordinates: [33.748, -84.387],
        lastUpdate: Date.now()
      }
    ]
  };
}