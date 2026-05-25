import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AlertScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alerts</Text>
      <Text>Intrusion Alerts</Text>
      <Text>Smoke Detection Alerts</Text>
      <Text>Gas Leak Alerts</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {padding:16},
  title: {fontSize:20,marginBottom:8}
});