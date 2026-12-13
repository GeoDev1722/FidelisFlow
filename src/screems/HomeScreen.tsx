import React from 'react';
import {Image, View, StyleSheet, Text } from 'react-native';


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/logo-default.png')} style={{ width: 140, height: 140 }} />
      <Text style={styles.title}>Fidelis</Text>
      <Text >Escuela Sabática</Text>
      <Text>Iniciar Sesión</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F2FD',
  },
  title: {
    fontSize: 24,
  },
});
