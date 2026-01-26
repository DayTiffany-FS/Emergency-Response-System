import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Incident, Unit } from '../types/emergencyDashboard';

interface OperationsPanelProps {
  incidents: Incident[];
  units: Unit[];
}

export default function OperationsPanel({ incidents, units }: OperationsPanelProps) {
  const activeIncidents = incidents.filter(i => i.status === 'active');
  const availableUnits = units.filter(u => u.status === 'available');
  const deployedUnits = units.filter(u => u.status === 'deployed');

  const availabilityPercent = units.length
    ? Math.round((availableUnits.length / units.length) * 100)
    : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>OPERATIONS OVERVIEW</Text>

      <View style={styles.grid}>
        <Data label="ACTIVE INCIDENTS" value={activeIncidents.length} />
        <Data label="AVAILABLE UNITS" value={availableUnits.length} />
        <Data label="DEPLOYED UNITS" value={deployedUnits.length} />
        <Data label="AVAILABILITY" value={`${availabilityPercent}%`} />
      </View>

      <View style={styles.bar}>
        <View style={[styles.fill, { width: `${availabilityPercent}%` }]} />
      </View>
    </View>
  );
}

function Data({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.item}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 15,
    margin: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  title: {
    color: '#888',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  item: { width: '48%', alignItems: 'center', marginBottom: 12 },
  label: { color: '#666', fontSize: 10 },
  value: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  bar: {
    height: 6,
    backgroundColor: '#333',
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 8,
  },
  fill: {
    height: '100%',
    backgroundColor: '#00FF88',
  },
});