
import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';


import TabNavigator from './src/TabNavigator';
import SplashScreen from './src/screems/SplashScreen';



export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSplashVisible(false);
      // Aquí puedes realizar cualquier acción después de 3 segundos
      console.log('Han pasado 3 segundos');
    }, 3000);

    return () => clearTimeout(timer); // Limpiar el temporizador si el componente se desmonta antes de los 3 segundos
  }, []);

  return (
    isSplashVisible ? (
      <SplashScreen />
    ) : ( 
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  ))
}
