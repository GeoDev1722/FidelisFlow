
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../HomeScreen';
import ClassDetailScreen from '../ClassDetailScreeen';

export type RootStackParamList = {
  Home: undefined;
  ClassDetail: {
    classId: number;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="ClassDetail"
        component={ClassDetailScreen}
      />
    </Stack.Navigator>
  );
}
