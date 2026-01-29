import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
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
  const center: [number, number] = [33.7490, -84.3880]; // default Atlanta

  return (
    <MapContainer center={center} zoom={12} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Incident Markers */}
      {incidents.map(incident =>
        Array.isArray(incident.coordinates) && incident.coordinates.length === 2 ? (
          <Marker
            key={incident.id}
            position={[
              incident.coordinates[0] ?? center[0],
              incident.coordinates[1] ?? center[1],
            ]}
          >
            <Popup>
              <div>
                <strong>{(incident.type ?? 'UNKNOWN').toUpperCase()}</strong><br />
                Priority: {incident.priority ?? 'N/A'}<br />
                Status: {incident.status ?? 'N/A'}<br />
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
        ) : null
      )}

      {/* Unit Markers */}
      {units.map(unit =>
        Array.isArray(unit.coordinates) && unit.coordinates.length === 2 ? (
          <CircleMarker
            key={unit.id}
            center={[
              unit.coordinates[0] ?? center[0],
              unit.coordinates[1] ?? center[1],
            ]}
            radius={8}
            color={unit.status === 'available' ? 'green' : unit.status === 'deployed' ? 'orange' : 'red'}
          >
            <Popup>
              <div>
                <strong>{(unit.type ?? 'UNKNOWN').toUpperCase()}</strong><br />
                Status: {unit.status ?? 'N/A'}<br />
                Last Update: {unit.lastUpdate ? new Date(unit.lastUpdate).toLocaleTimeString() : 'N/A'}
              </div>
            </Popup>
          </CircleMarker>
        ) : null
      )}
    </MapContainer>
  );
}