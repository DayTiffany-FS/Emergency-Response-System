// src/components/IncidentFilterPanel.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Incident } from '../types/emergencyDashboard';

interface IncidentFilterPanelProps {
  incidents: Incident[];
  onFilterChange: (filteredIncidents: Incident[]) => void;
}

export default function IncidentFilterPanel({ incidents, onFilterChange }: IncidentFilterPanelProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'fire' | 'medical' | 'hazard'>('all');

  const handleFilter = (type: 'all' | 'fire' | 'medical' | 'hazard') => {
    setActiveFilter(type);
    if (type === 'all') {
      onFilterChange(incidents);
    } else {
      onFilterChange(incidents.filter(i => i.type === type));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Filter Incidents:</Text>
      <View style={styles.buttonsRow}>
        {['all', 'fire', 'medical', 'hazard'].map(type => (
          <TouchableOpacity
            key={type}
            style={[styles.button, activeFilter === type && styles.activeButton]}
            onPress={() => handleFilter(type as any)}
          >
            <Text style={styles.buttonText}>{type.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#222',
    borderRadius: 8,
    marginVertical: 5,
  },
  label: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 5,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#444',
  },
  activeButton: {
    backgroundColor: '#00FF88',
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});