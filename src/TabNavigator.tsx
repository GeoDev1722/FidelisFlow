import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './screems/HomeScreen';
import ProfileScreen from './screems/ProfileScreen';
import SettingsScreen from './screems/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#7C3AED',
        tabBarInactiveTintColor: '#999999',
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
      />

      <Tab.Screen
        name="Ajustes"
        component={SettingsScreen}
      />
    </Tab.Navigator>
  );
}