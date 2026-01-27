import React from 'react';
import './App.css';
import ControlPanel from './components/ControlPanel';
import AdminDashboard from './components/AdminDashboard';
import UnitList from './components/UnitList'; // New list component
import { useEmergencyDashboard } from './hooks/useEmergencyDashboard'; // your web hook

function App() {
  const {
    connected,
    units,
    incidents,
    metrics,
    updateEnvironment,
    assignUnit,
    resolveIncident
  } = useEmergencyDashboard();

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚦 Automotive Traffic Control Center</h1>
        <div className="header-info">
          <span>Real-time Vehicle Monitoring & Management System</span>
        </div>
      </header>

      <main className="app-main">
        <div className="main-grid">
          {/* Unit list replaces the map */}
          <div className="map-section">
            <UnitList units={units} />
          </div>

          <div className="control-section">
            <ControlPanel
              activeIncidents={incidents}
              onEnvironmentUpdate={updateEnvironment}
              onAssignUnit={assignUnit}
              onResolveIncident={resolveIncident}
            />
          </div>
        </div>

        <div className="admin-section">
          <AdminDashboard metrics={metrics} connectionStatus={connected} />
        </div>
      </main>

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