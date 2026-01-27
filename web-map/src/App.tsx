import React from 'react';
import './App.css';
import { useTrafficControl } from './hooks/useTrafficControl';
import ControlPanel from './components/ControlPanel';
import AdminDashboard from './components/AdminDashboard';
import UnitList from './components/UnitList'; // New list component

function App() {
  const {
    connected,
    vehicles,
    systemMetrics,
    speedZones,
    alerts,
    updateEnvironment,
    createAlert,
    updateSpeedLimit
  } = useTrafficControl();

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
            <UnitList units={vehicles} />
          </div>

          <div className="control-section">
            <ControlPanel
              currentSpeedLimit={55}
              activeAlerts={alerts}
              onSpeedLimitChange={updateSpeedLimit}
              onAlertCreate={createAlert}
              onEnvironmentUpdate={updateEnvironment}
            />
          </div>
        </div>

        <div className="admin-section">
          <AdminDashboard metrics={systemMetrics} connectionStatus={connected} />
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