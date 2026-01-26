import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Incident, Unit } from '../types/emergencyDashboard';

interface WarningPanelProps {
  incidents: Incident[];
  units: Unit[];
}

export default function WarningPanel({ incidents, units }: WarningPanelProps) {
  const criticalIncidents = incidents.filter(
    i => i.priority === 'high' && i.status === 'active'
  );

  const offlineUnits = units.filter(u => u.status === 'offline');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ACTIVE WARNINGS</Text>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {criticalIncidents.map(i => (
          <Text key={i.id} style={styles.warning}>
            🔥 {i.type.toUpperCase()} – {i.location}
          </Text>
        ))}

        {offlineUnits.map(u => (
          <Text key={u.id} style={styles.warning}>
            🚫 {u.type.toUpperCase()} OFFLINE
          </Text>
        ))}

        {criticalIncidents.length === 0 && offlineUnits.length === 0 && (
          <Text style={styles.ok}>✅ No critical warnings</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 12,
    margin: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  title: {
    color: '#FF4444',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  list: { maxHeight: 120 },
  warning: { color: '#FF6666', fontSize: 11, marginBottom: 4 },
  ok: { color: '#00FF88', fontSize: 11, textAlign: 'center' },
});