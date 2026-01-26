// src/components/SeveritySlider.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';

interface Props {
  onChange: (value: number) => void;
}

export default function SeveritySlider({ onChange }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>SEVERITY</Text>

      <Slider
        minimumValue={1}
        maximumValue={5}
        step={1}
        value={2}
        onValueChange={onChange}
        minimumTrackTintColor="#FF9800"
        maximumTrackTintColor="#555"
        thumbTintColor="#FF5722"
      />

      <Text style={styles.helper}>1 = Low, 5 = Critical</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    width: '100%',
  },
  label: {
    color: '#fff',
    marginBottom: 8,
    fontWeight: 'bold',
  },
  helper: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 4,
  },
});