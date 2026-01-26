// src/components/EmergencyControls.tsx
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, Vibration } from 'react-native';

export default function EmergencyControls({ onActivate }: { onActivate: (action: string) => void }) {
  const [holdingBrake, setHoldingBrake] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const brakeTimer = useRef<NodeJS.Timeout | null>(null);

  const startPanicBrake = () => {
    setHoldingBrake(true);
    Animated.timing(scaleAnim, { toValue: 0.9, duration: 100, useNativeDriver: true }).start();
    Vibration.vibrate(50);

    let force = 0;
    brakeTimer.current = setInterval(() => {
      force = Math.min(1, force + 0.1);
      onActivate(`panicBrake:${force}`);
    }, 50);
  };

  const stopPanicBrake = () => {
    setHoldingBrake(false);
    Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }).start();
    if (brakeTimer.current) clearInterval(brakeTimer.current);
    onActivate('panicBrake:0');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>EMERGENCY</Text>

      <Pressable onPress={() => onActivate('sos')} style={styles.button}>
        <Text style={styles.buttonText}>SOS</Text>
      </Pressable>

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Pressable
          onPressIn={startPanicBrake}
          onPressOut={stopPanicBrake}
          style={[styles.button, styles.panicButton]}
        >
          <Text style={styles.buttonText}>PANIC BRAKE</Text>
        </Pressable>
      </Animated.View>

      <Pressable onPress={() => onActivate('siren')} style={styles.button}>
        <Text style={styles.buttonText}>ALARM</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 10 },
  title: { color: '#FF4444', fontWeight: 'bold' },
  button: {
    width: 120,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  panicButton: { backgroundColor: '#FF0000' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});