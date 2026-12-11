
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Image,
  Text,
  Animated,
  Easing,
} from 'react-native';

export default function SplashScreen() {
  const [spinValue] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [spinValue]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/background.jpeg')}
        style={styles.background}
      />

      <View style={styles.logoContainer}>
        <Image
          style={styles.logo}
          source={require('../../assets/logo.png')}
        />
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.title1}>
          Sirviendo con fidelidad
        </Text>

        <Text style={styles.title2}>
          en la obra de Dios
        </Text>
      </View>

      <Animated.View
        style={[
          styles.loader,
          { transform: [{ rotate: spin }] },
        ]}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E293B',
  },

  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },

  background: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    resizeMode: 'cover',
  },

  titleContainer: {
    alignItems: 'center',
  },

  title1: {
    marginTop: 20,
    color: '#FFFFFF',
  },

  title2: {
    marginTop: 5,
    color: '#FFFFFF',
  },

  loader: {
    marginTop: 35,
    width: 35,
    height: 35,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.25)',
    borderTopColor: '#FFFFFF',
  },
});
