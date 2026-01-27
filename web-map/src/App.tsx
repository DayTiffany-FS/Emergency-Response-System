import React from 'react';
import './App.css';

import ControlPanel from './components/ControlPanel';
import AdminDashboard from './components/AdminDashboard';
import { useEmergencyDashboard } from './hooks/useEmergencyDashboard';
import MapView from './components/MapView';

function App() {
  const {
    connected,
    units,
    incidents,
    metrics,
    updateEnvironment,
    assignUnit,
    resolveIncident,
  } = useEmergencyDashboard();

  return (
    <div className="App">
      {/* HEADER */}
      <header className="app-header">
        <h1>🚦 Automotive Traffic Control Center</h1>
        <div className="header-info">
          <span>Real-time Vehicle Monitoring & Management System</span>
          <span className={`status ${connected ? 'online' : 'offline'}`}>
            {connected ? '🟢 Connected' : '🔴 Disconnected'}
          </span>
        </div>
      </header>

      {/* MAIN GRID */}
      <main className="app-main">
        <div className="main-grid">
          {/* LEFT: Map */}
          <div className="map-section">
            <MapView
              units={units}
              incidents={incidents}
              assignUnit={assignUnit}
            />
          </div>

          {/* RIGHT: Control panel */}
          <section className="control-section">
            <h2>Incident Control</h2>
            <ControlPanel
              activeIncidents={incidents}
              onEnvironmentUpdate={updateEnvironment}
              onAssignUnit={assignUnit}
              onResolveIncident={resolveIncident}
            />
          </section>
        </div>

        {/* BOTTOM: Admin metrics */}
        <section className="admin-section">
          <AdminDashboard
            metrics={metrics}
            connectionStatus={connected}
          />
        </section>
      </main>

      {/* FOOTER */}
      <footer className="app-footer">
        <div className="footer-content">
          <span>Automotive Interface Suite • Lesson 4: Web Traffic Control Center</span>
          <span>Status: {connected ? '🟢 Connected' : '🔴 Disconnected'}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;