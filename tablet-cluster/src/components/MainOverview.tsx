import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import IncidentLoadGauge from './IncidentLoadGauge';
import UnitLoadGauge from './UnitLoadGauge';

const { width } = Dimensions.get('window');

export default function MainOverview({
  incidents,
  units
}: {
  incidents: any[];
  units: any[];
}) {
  return (
    <View style={styles.container}>
      <IncidentLoadGauge
        count={incidents.length}
        size={width > 900 ? 240 : 200}
        max={20}
      />

      <UnitLoadGauge
        active={units.filter(u => u.responding).length}
        total={units.length}
        size={width > 900 ? 200 : 160}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    gap: 30,
  },
});