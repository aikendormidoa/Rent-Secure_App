import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function EmergencyButton({onPress}){
  return (
    <TouchableOpacity onPress={onPress} style={{backgroundColor:'red',padding:12,borderRadius:8}}>
      <Text style={{color:'#fff'}}>EMERGENCY</Text>
    </TouchableOpacity>
  );
}
