// App.tsx
import React from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import EmergencyControls from './src/components/EmergencyControls';
import { useIncidentConnection } from './src/hooks/useIncidentConnection';

export default function App() {
  // Use the hook **inside the component**
  const { incidentState, sendAction, connected } = useIncidentConnection();

  // Handler for emergency actions
  const handleEmergency = (action: string) => {
    console.log('Emergency action triggered:', action);

    // Example: show alert for testing
    if (action.startsWith('panicBrake')) {
      const force = action.split(':')[1] || '';
      Alert.alert('Panic Brake Activated', `Force: ${force}`);
      // Optionally send to server
      sendAction({ type: 'moveResponder', payload: { id: 'responder-1', x: Math.random() * 100, y: Math.random() * 100 } });
    } else if (action === 'sos') {
      Alert.alert('SOS Triggered', 'Emergency signal sent!');
      sendAction({ type: 'addNote', payload: 'SOS triggered by mobile user' });
    } else if (action === 'siren') {
      Alert.alert('Alarm Activated', 'Siren is ON!');
      sendAction({ type: 'addNote', payload: 'Siren activated by mobile user' });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🚨 Emergency Controls</Text>
        <Text style={styles.status}>
          Status: {connected ? '🟢 Connected' : '🔴 Disconnected'}
        </Text>
      </View>

      {/* Centered Emergency Controls */}
      <View style={styles.centerControls}>
        <EmergencyControls onActivate={handleEmergency} />
      </View>

      {/* Optional: Show a list of responders for debugging */}
      <View style={styles.debug}>
        {incidentState.responders.map((r) => (
          <Text key={r.id} style={styles.responder}>
            {r.id} - {r.status} @ ({r.x.toFixed(1)}, {r.y.toFixed(1)})
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    paddingVertical: 20,
    backgroundColor: '#2a2a2a',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#444',
  },
  title: {
    color: '#FF4444',
    fontSize: 24,
    fontWeight: 'bold',
  },
  status: {
    color: '#888',
    marginTop: 5,
  },
  centerControls: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  debug: {
    width: '90%',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#555',
  },
  responder: {
    color: '#00FF88',
    fontSize: 14,
    marginVertical: 2,
  },
});