import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function ResolveButton({ onResolve }: { onResolve: () => void }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onResolve}>
      <Text style={styles.text}>RESOLVE</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#B00020',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});