import React from 'react';
import { View, Text } from 'react-native';

export default function SensorStatus({name, status}){
  return (
    <View>
      <Text>{name}: {status}</Text>
    </View>
  );
}
