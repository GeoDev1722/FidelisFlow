
import { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';

import TabNavigator from './src/TabNavigator';

// Mantener visible la Splash Screen
void SplashScreen.preventAutoHideAsync();

export default function App() {

  

  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}
