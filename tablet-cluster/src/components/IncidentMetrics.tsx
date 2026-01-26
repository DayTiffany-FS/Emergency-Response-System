import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function IncidentMetrics({ incidents, units }:
  { incidents: any[]; units: any[] }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Metrics Placeholder</Text>
      <Text style={styles.text}>Incidents: {incidents.length}</Text>
      <Text style={styles.text}>Units: {units.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: { color: '#fff' },
});