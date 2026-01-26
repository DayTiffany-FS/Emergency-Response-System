// src/components/IncidentMonitor.tsx

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SeveritySlider from './SeveritySlider';
import ResourceSlider from './ResourceSlider';
import ResolveButton from './ResolveButton';
import { useIncidentConnection } from '../hooks/useIncidentConnection';

export default function IncidentMonitor() {
  const { incidentState, connected, sendAction } = useIncidentConnection();

  return (
    <View style={styles.container}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <Text style={styles.title}>🚨 Emergency Incident Monitor</Text>
        <Text style={styles.status}>
          {connected ? '🟢 Connected' : '🔴 Disconnected'}
        </Text>
      </View>

      {/* ================= STATUS ================= */}
      <View style={styles.statusBox}>
        <Text style={styles.label}>
          Severity: <Text style={styles.value}>{incidentState.status.severity}</Text>
        </Text>
        <Text style={styles.label}>
          Active: <Text style={styles.value}>{incidentState.status.active ? 'Yes' : 'No'}</Text>
        </Text>
      </View>

      {/* ================= CONTROLS ================= */}
      <View style={styles.controlsRow}>
        {/* LEFT: Severity control */}
        <View style={styles.left}>
          <Text style={styles.sectionTitle}>PRIORITY</Text>
          <SeveritySlider
            onChange={(severity) => {
              sendAction({ type: 'setSeverity', payload: severity });
            }}
          />
        </View>

        {/* CENTER: Info */}
        <View style={styles.center}>
          <Text style={styles.centerTitle}>INCIDENT CONTROL</Text>
          <Text style={styles.centerText}>Adjust severity and resources</Text>
        </View>

        {/* RIGHT: Resources + Resolve */}
        <View style={styles.right}>
          <Text style={styles.sectionTitle}>RESOURCES</Text>
          <ResourceSlider
            onAllocate={(percent) => {
              sendAction({ type: 'allocateResources', payload: percent });
            }}
          />

          <ResolveButton
            onResolve={() => {
              sendAction({ type: 'resolveIncident' });
            }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  status: {
    color: '#aaa',
    fontSize: 14,
  },
  statusBox: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  label: {
    color: '#888',
    fontSize: 14,
  },
  value: {
    color: '#00FF88',
    fontWeight: 'bold',
  },
  controlsRow: {
    flex: 1,
    flexDirection: 'row',
  },
  left: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  right: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#888',
    fontSize: 12,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  centerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  centerText: {
    color: '#aaa',
    fontSize: 12,
    textAlign: 'center',
  },
});