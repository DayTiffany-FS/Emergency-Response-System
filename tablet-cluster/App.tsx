import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Dimensions, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Updated hook
import { useEmergencyDashboard } from './src/hooks/useEmergencyDashboardConnection';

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
  // Use the correct hook
  const {
    connected,
    units,
    incidents,
    metrics,
    assignUnit,
    resolveIncident,
    updateEnvironment,
  } = useEmergencyDashboard();

  const [filteredIncidents, setFilteredIncidents] = useState(incidents);

  // Keep filtered list in sync with updates
  useEffect(() => {
    setFilteredIncidents(incidents);
  }, [incidents]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* HEADER */}
      <IncidentHeader
        connected={connected}
        lastUpdate={metrics.lastUpdate}
        activeIncidents={incidents.length}
      />

      {/* DASHBOARD */}
      <ScrollView contentContainerStyle={styles.dashboard}>
        <IncidentFilterPanel
          incidents={incidents}
          onFilterChange={setFilteredIncidents}
        />

        <View style={styles.row}>
          <IncidentMetrics incidents={filteredIncidents} units={units} />
          <OperationsPanel incidents={filteredIncidents} units={units} />
        </View>

        {/* ACTIONS → now call correct functions from the hook */}
        <ActionPanel
          incidents={filteredIncidents}
          units={units}
          onDispatchUnit={(incidentId, unitId) => assignUnit(unitId, incidentId)}
          onResolveIncident={(incidentId) => resolveIncident(incidentId)}
          onAddNote={(incidentId, note) =>
            updateEnvironment({ notes: [{ incidentId, note }] })
          }
        />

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