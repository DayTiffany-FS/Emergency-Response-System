import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResourcePanel({ units }: { units: any[] }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Resource Panel</Text>
      {units.map((unit, idx) => (
        <Text key={idx} style={styles.text}>
          {unit.type} - {unit.status}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 10,
    backgroundColor: '#222',
  },
  text: { color: '#fff', fontSize: 14 },
});