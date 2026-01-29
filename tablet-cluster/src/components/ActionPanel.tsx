// src/components/ActionPanel.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Incident, Unit } from '../types/emergencyDashboard';

interface ActionPanelProps {
  incidents: Incident[];
  units: Unit[];
  onDispatchUnit: (incidentId: string, unitId: string) => void;
  onResolveIncident: (incidentId: string) => void;
  onAddNote: (incidentId: string, note: string) => void;
}

export default function ActionPanel({
  incidents,
  units,
  onDispatchUnit,
  onResolveIncident,
  onAddNote,
}: ActionPanelProps) {
  return (
    <View style={styles.container}>
      {incidents.map(incident => {
        // Safely fallback values
        const typeLabel = (incident.type ?? 'UNKNOWN').toUpperCase();
        const locationLabel = incident.location ?? 'N/A';
        const incidentId = incident.id ?? 'unknown-id';

        return (
          <View key={incidentId} style={styles.incidentRow}>
            <Text style={styles.incidentLabel}>
              {typeLabel} - {locationLabel}
            </Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: '#00FF88' }]}
                onPress={() => {
                  const availableUnit = units.find(u => u.id && u.status === 'available');
                  if (availableUnit) onDispatchUnit(incidentId, availableUnit.id);
                  else alert('No available units!');
                }}
              >
                <Text style={styles.buttonText}>DISPATCH</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, { backgroundColor: '#FFD700' }]}
                onPress={() => onAddNote(incidentId, 'Checked on-site')}
              >
                <Text style={styles.buttonText}>ADD NOTE</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, { backgroundColor: '#FF4444' }]}
                onPress={() => onResolveIncident(incidentId)}
              >
                <Text style={styles.buttonText}>RESOLVE</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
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
  incidentRow: {
    marginBottom: 10,
  },
  incidentLabel: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 6,
  },
  button: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  buttonText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
  },
});