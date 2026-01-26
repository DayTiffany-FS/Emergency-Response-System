import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Hooks
import { useEmergencyDashboardConnection } from './src/hooks/useEmergencyDashboardConnection';

// Components
import IncidentHeader from './src/components/IncidentHeader';
import IncidentMetrics from './src/components/IncidentMetrics';
import ResourcePanel from './src/components/ResourcePanel';
import WarningPanel from './src/components/WarningPanel';
import OperationsPanel from './src/components/OperationsPanel';
import IncidentFilterPanel from './src/components/IncidentFilterPanel';
import ActionPanel from './src/components/ActionPanel';

const { width } = Dimensions.get('window');
const isLandscape = width > 900;

export default function App() {
  const { connected, lastUpdate, incidents, units } =
    useEmergencyDashboardConnection();

  // Local state for filtered incidents
  const [filteredIncidents, setFilteredIncidents] = useState(incidents);

  // Keep filteredIncidents in sync when incidents change
  useEffect(() => {
    setFilteredIncidents(incidents);
  }, [incidents]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* ===== HEADER (always visible) ===== */}
      <IncidentHeader
        connected={connected}
        lastUpdate={lastUpdate}
        activeIncidents={incidents.length}
      />

      {/* ===== MAIN DASHBOARD ===== */}
      <ScrollView contentContainerStyle={styles.dashboard}>

        {/* ===== FILTER PANEL ===== */}
        <IncidentFilterPanel
          incidents={incidents}
          onFilterChange={setFilteredIncidents}
        />

        {/* ===== TOP ROW: metrics + operations ===== */}
        <View style={styles.row}>
          <IncidentMetrics incidents={filteredIncidents} units={units} />
          <OperationsPanel incidents={filteredIncidents} units={units} />
        </View>

        {/* ===== ACTION PANEL: quick touch buttons ===== */}
        <ActionPanel
          incidents={filteredIncidents}
          units={units}
          onDispatchUnit={(incidentId, unitId) =>
            console.log('Dispatch', incidentId, unitId)
          }
          onResolveIncident={(incidentId) =>
            console.log('Resolve', incidentId)
          }
          onAddNote={(incidentId, note) =>
            console.log('Add Note', incidentId, note)
          }
        />

        {/* ===== BOTTOM ROW: resources + warnings ===== */}
        <View style={styles.row}>
          <ResourcePanel units={units} />
          <WarningPanel incidents={filteredIncidents} units={units} />
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    paddingTop: 10,
  },
  dashboard: {
    padding: 10,
    paddingBottom: 30,
  },
  row: {
    flexDirection: isLandscape ? 'row' : 'column',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
});