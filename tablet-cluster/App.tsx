// App.tsx
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Hook (ONLY ONE)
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
  const {
    connected,
    lastUpdate,
    incidents,
    units,
    sendAction,
  } = useEmergencyDashboardConnection();

  const [filteredIncidents, setFilteredIncidents] = useState(incidents);

  // Keep filtered list in sync
  useEffect(() => {
    setFilteredIncidents(incidents);
  }, [incidents]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* HEADER */}
      <IncidentHeader
        connected={connected}
        lastUpdate={lastUpdate}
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

        {/* ACTIONS → now talk to server */}
        <ActionPanel
          incidents={filteredIncidents}
          units={units}
          onDispatchUnit={(incidentId, unitId) =>
            sendAction({
              type: 'dispatchUnit',
              payload: { incidentId, unitId }
            })
          }
          onResolveIncident={(incidentId) =>
            sendAction({
              type: 'resolveIncident',
              payload: { incidentId }
            })
          }
          onAddNote={(incidentId, note) =>
            sendAction({
              type: 'addNote',
              payload: { incidentId, note }
            })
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