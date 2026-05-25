import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>RentSecure</Text>
      <Text style={styles.subtitle}>Smart Security Monitoring Active</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a'
  },
  title: {
    color: 'white',
    fontSize: 28,
    marginBottom: 8
  },
  subtitle: {color: 'white'}
});