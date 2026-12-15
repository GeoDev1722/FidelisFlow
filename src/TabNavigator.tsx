import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { RootStackParamList } from './screems/navigation/ClassesStack';


import HomeScreen from './screems/HomeScreen';
import ProfileScreen from './screems/ProfileScreen';
import SettingsScreen from './screems/SettingsScreen';
import ClassDetailScreen from './screems/ClassDetailScreeen';

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen options={{ headerShown: false }} name="Home" component={ProfileScreen} />
      <Stack.Screen options={{ headerTitle: "Volver" }} name="ClassDetail" component={ClassDetailScreen} />
    </Stack.Navigator>
  );
}

const Tab = createBottomTabNavigator();

 function TabNavigator() {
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
        component={RootStack}
      />

      <Tab.Screen
        name="Ajustes"
        component={SettingsScreen}
      />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  return (
      <TabNavigator />
   
  );
}