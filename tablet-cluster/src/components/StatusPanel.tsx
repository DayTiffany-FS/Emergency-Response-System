import React from 'react';
import { View, StyleSheet } from 'react-native';
import WarningPanel from './WarningPanel';
import OperationsPanel from './OperationsPanel';

export default function StatusPanel({
  incidents,
  units
}: {
  incidents: any[];
  units: any[];
}) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <WarningPanel incidents={incidents} units={units} />
      </View>

      <View style={styles.right}>
        <OperationsPanel incidents={incidents} units={units} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 20,
  },
  left: { flex: 1 },
  right: { flex: 1 },
});