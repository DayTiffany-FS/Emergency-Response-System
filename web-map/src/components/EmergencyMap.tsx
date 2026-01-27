import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { UnitPosition, IncidentMarker, MapConfig } from '../types/web';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

interface EmergencyMapProps {
  units: UnitPosition[];
  incidents: IncidentMarker[];
  config: MapConfig;
  onMapClick: (lng: number, lat: number) => void;
}

export default function EmergencyMap({ units, incidents, config, onMapClick }: EmergencyMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const onMapClickRef = useRef(onMapClick);
  useEffect(() => { onMapClickRef.current = onMapClick; }, [onMapClick]);

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: config.center,
      zoom: config.zoom,
    });

    map.current.on('load', () => setMapLoaded(true));

    map.current.on('click', (e) => onMapClickRef.current(e.lngLat.lng, e.lngLat.lat));

    return () => { map.current?.remove(); map.current = null; };
  }, []);

  // Update unit markers
  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    const features = units.map(u => ({
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: u.coordinates },
      properties: { id: u.id, status: u.status, type: u.type, lastUpdate: u.lastUpdate }
    }));

    const source = map.current.getSource('units') as mapboxgl.GeoJSONSource;
    if (source) source.setData({ type: 'FeatureCollection', features });
  }, [units, mapLoaded]);

  // Update incident markers
  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    const features = incidents.map(i => ({
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: i.coordinates },
      properties: { id: i.id, type: i.type, priority: i.priority, status: i.status }
    }));

    const source = map.current.getSource('incidents') as mapboxgl.GeoJSONSource;
    if (source) source.setData({ type: 'FeatureCollection', features });
  }, [incidents, mapLoaded]);

  return <div ref={mapContainer} style={{ width: '100%', height: '100%', borderRadius: 8 }} />;
}