// server/src/types.ts
export type DeviceType = "mobile" | "tablet" | "web";

export interface Vehicle {
  id: string;
  status: "idle" | "en-route" | "on-scene";
  lat: number;
  lng: number;
}

export interface Incident {
  id: string;
  lat: number;
  lng: number;
  status: "active" | "resolved";
}

export interface SystemMetrics {
  connectedDevices: {
    mobile: number;
    tablet: number;
    web: number;
  };
  serverUptime: number;
  activeIncidents: number;
}