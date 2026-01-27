import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { UnitPosition, IncidentMarker } from '../types/web';

import 'leaflet/dist/leaflet.css';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapViewProps {
  units: UnitPosition[];
  incidents: IncidentMarker[];
  assignUnit: (unitId: string, incidentId: string) => void;
}

export default function MapView({ units, incidents, assignUnit }: MapViewProps) {
  const center: [number, number] = [33.7490, -84.3880]; // Atlanta default

  return (
    <MapContainer center={center} zoom={12} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Incident Markers */}
      {incidents.map(incident => (
        <Marker key={incident.id} position={[incident.coordinates[1], incident.coordinates[0]]}>
          <Popup>
            <div>
              <strong>{incident.type.toUpperCase()}</strong><br />
              Priority: {incident.priority}<br />
              Status: {incident.status}<br />
              <button
                onClick={() => {
                  const availableUnit = units.find(u => u.status === 'available');
                  if (availableUnit) assignUnit(availableUnit.id, incident.id);
                  else alert('No available units!');
                }}
              >
                Assign Nearest Unit
              </button>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Unit Markers */}
      {units.map(unit => (
        <CircleMarker
          key={unit.id}
          center={[unit.coordinates[1], unit.coordinates[0]]}
          radius={8}
          color={unit.status === 'available' ? 'green' : unit.status === 'deployed' ? 'orange' : 'red'}
        >
          <Popup>
            <div>
              <strong>{unit.type.toUpperCase()}</strong><br />
              Status: {unit.status}<br />
              Last Update: {new Date(unit.lastUpdate).toLocaleTimeString()}
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}