// src/components/ResourceSlider.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';

interface Props {
  onAllocate: (percent: number) => void;
}

export default function ResourceSlider({ onAllocate }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>RESOURCE ALLOCATION</Text>

      <Slider
        minimumValue={0}
        maximumValue={100}
        step={5}
        value={0}
        onValueChange={onAllocate}
        minimumTrackTintColor="#4CAF50"
        maximumTrackTintColor="#555"
        thumbTintColor="#8BC34A"
      />

      <Text style={styles.helper}>0% – 100%</Text>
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