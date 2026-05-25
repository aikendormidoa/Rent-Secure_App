import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>RentSecure</Text>
      <Text>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex:1,justifyContent:'center',alignItems:'center'},
  title: {fontSize:28,marginBottom:8}
});
