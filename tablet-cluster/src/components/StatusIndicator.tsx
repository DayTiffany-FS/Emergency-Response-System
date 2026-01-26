import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

interface StatusIndicatorProps {
  active: boolean;
  type: 'info' | 'warning' | 'critical' | 'success';
  icon: string;
  label: string;
  blinking?: boolean;
}

export default function StatusIndicator({
  active,
  type,
  icon,
  label,
  blinking = false,
}: StatusIndicatorProps) {
  const opacity = useRef(new Animated.Value(active ? 1 : 0.3)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (active && blinking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0.2, duration: 500, useNativeDriver: true }),
        ])
      ).start();
    } else if (active) {
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();

      Animated.sequence([
        Animated.timing(scale, { toValue: 1.2, duration: 150, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 150, useNativeDriver: true }),
      ]).start();
    } else {
      opacity.stopAnimation();
      Animated.timing(opacity, { toValue: 0.3, duration: 200, useNativeDriver: true }).start();
    }
  }, [active, blinking]);

  const color = (() => {
    switch (type) {
      case 'critical':
        return '#FF4444';
      case 'warning':
        return '#FFD700';
      case 'success':
        return '#00FF88';
      case 'info':
      default:
        return '#00AAFF';
    }
  })();

  return (
    <Animated.View style={[styles.container, { opacity, transform: [{ scale }] }]}>
      <View style={[styles.circle, { borderColor: color }]}>
        <Text style={[styles.icon, { color }]}>{icon}</Text>
      </View>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', margin: 6 },
  circle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  icon: { fontSize: 18 },
  label: { fontSize: 10, marginTop: 4, textAlign: 'center' },
});