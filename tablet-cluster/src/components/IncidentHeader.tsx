import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function IncidentHeader({
  connected,
  lastUpdate,
  activeIncidents
}: {
  connected: boolean;
  lastUpdate: number;
  activeIncidents: number;
}) {
  const isStale = Date.now() - lastUpdate > 5000;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Status: {connected ? (isStale ? 'Stale Data' : 'Online') : 'Offline'}
      </Text>

      <Text style={styles.text}>
        Last Update: {new Date(lastUpdate).toLocaleTimeString()}
      </Text>

      <Text style={styles.text}>
        Active Incidents: {activeIncidents}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 10,
    backgroundColor: '#222',
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  text: {
    color: '#fff',
    fontSize: 16,
  },
});