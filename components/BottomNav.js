import React from 'react';
import { View, Text } from 'react-native';

export default function BottomNav(){
  return (
    <View style={{flexDirection:'row',justifyContent:'space-around',padding:8}}>
      <Text>Home</Text>
      <Text>Alerts</Text>
      <Text>Settings</Text>
    </View>
  );
}
