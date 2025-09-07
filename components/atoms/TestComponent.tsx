import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function TestComponent() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Test Component
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#3b82f6', // bg-blue-500
    padding: 16, // p-4
    margin: 8, // m-2
    borderRadius: 8, // rounded-lg
  },
  text: {
    color: '#ffffff', // text-white
    textAlign: 'center', // text-center
    fontWeight: 'bold', // font-bold
  },
});
