// App.tsx
import React from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import EmergencyControls from './src/components/EmergencyControls';

export default function App() {
  // Handler for emergency actions
  const handleEmergency = (action: string) => {
    console.log('Emergency action triggered:', action);

    // Example: show alert for testing
    if (action.startsWith('panicBrake')) {
      Alert.alert('Panic Brake Activated', `Force: ${action.split(':')[1]}`);
    } else if (action === 'sos') {
      Alert.alert('SOS Triggered', 'Emergency signal sent!');
    } else if (action === 'siren') {
      Alert.alert('Alarm Activated', 'Siren is ON!');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🚨 Emergency Controls</Text>
      </View>

      {/* Centered Emergency Controls */}
      <View style={styles.centerControls}>
        <EmergencyControls onActivate={handleEmergency} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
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
  centerControls: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});