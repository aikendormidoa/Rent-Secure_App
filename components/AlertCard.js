import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AlertCard({title, subtitle}){
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({card:{padding:12,borderWidth:1,borderColor:'#ddd',borderRadius:6}})
