// src/components/UnitList.tsx
import React from 'react';
import { UnitPosition } from '../types/web';

interface UnitListProps {
  units: UnitPosition[];
}

export default function UnitList({ units }: UnitListProps) {
  return (
    <div className="unit-list">
      <h2>Active Units</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Status</th>
            <th>Coordinates</th>
            <th>Last Update</th>
          </tr>
        </thead>
        <tbody>
          {units.map(unit => (
            <tr key={unit.id}>
              <td>{unit.id}</td>
              <td>{unit.type}</td>
              <td>{unit.status}</td>
              <td>
                [{unit.coordinates[0].toFixed(4)}, {unit.coordinates[1].toFixed(4)}]
              </td>
              <td>{new Date(unit.lastUpdate).toLocaleTimeString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}