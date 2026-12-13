
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    console.log('Email:', email);
    console.log('Password:', password);
  };

  return (
    <View style={styles.container}>

      <StatusBar barStyle="dark-content" />

      {/* Ondas decorativas superiores */}
      <View style={styles.topBackground} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          {/* LOGO */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/logo-default.png')}
              style={styles.logo}
              resizeMode="contain"
            />

            <Text style={styles.logoTitle}>Fidelis</Text>
            <Text style={styles.logoSubtitle}>Escuela Sabática</Text>
          </View>

          {/* TITULO */}
          <View style={styles.header}>
            <Text style={styles.title}>Iniciar Sesión</Text>

            <Text style={styles.description}>
              Accede a tu cuenta para continuar
            </Text>
          </View>

          {/* FORMULARIO */}
          <View style={styles.form}>

            {/* EMAIL */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="person-outline"
                size={21}
                color="#263568"
              />

              <TextInput
                style={styles.input}
                placeholder="Correo electrónico"
                placeholderTextColor="#777B94"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* PASSWORD */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={21}
                color="#263568"
              />

              <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="#777B94"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={21}
                  color="#263568"
                />
              </TouchableOpacity>
            </View>

            {/* BOTON INGRESAR */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              <Text style={styles.loginButtonText}>
                Ingresar
              </Text>
            </TouchableOpacity>

            {/* RECUPERAR CONTRASEÑA */}
            <TouchableOpacity style={styles.forgotButton}>
              <Text style={styles.forgotText}>
                ¿Olvidaste tu contraseña?
              </Text>
            </TouchableOpacity>

            {/* SEPARADOR */}
            <View style={styles.separator}>
              <View style={styles.separatorLine} />
              <Text style={styles.separatorText}>o</Text>
              <View style={styles.separatorLine} />
            </View>

            {/* CREAR CUENTA */}
            <TouchableOpacity
              style={styles.registerButton}
              activeOpacity={0.8}
            >
              <Text style={styles.registerText}>
                Crear cuenta
              </Text>
            </TouchableOpacity>

          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* ONDAS INFERIORES */}
      <View style={styles.bottomWaveOne} />
      <View style={styles.bottomWaveTwo} />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F9FF',
    overflow: 'hidden',
  },

  topBackground: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: 160,
    backgroundColor: '#F0F2FD',
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 32,
    paddingTop: 45,
    paddingBottom: 120,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },

  logo: {
    width: 105,
    height: 105,
  },

  logoTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#17275B',
    marginTop: -2,
  },

  logoSubtitle: {
    fontSize: 13,
    color: '#17275B',
    marginTop: -2,
  },

  header: {
    alignItems: 'center',
    marginBottom: 23,
  },

  title: {
    fontSize: 23,
    fontWeight: '800',
    color: '#17275B',
  },

  description: {
    fontSize: 14,
    color: '#303B60',
    marginTop: 5,
  },

  form: {
    width: '100%',
  },

  inputContainer: {
    height: 48,
    borderWidth: 1,
    borderColor: '#DDE0F0',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    marginBottom: 10,
    backgroundColor: '#FAFAFF',
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    color: '#17275B',
    marginLeft: 12,
  },

  loginButton: {
    height: 42,
    backgroundColor: '#4930C5',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    elevation: 3,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  forgotButton: {
    alignItems: 'center',
    marginTop: 17,
  },

  forgotText: {
    color: '#17275B',
    fontSize: 12,
    fontWeight: '600',
  },

  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    gap: 12,
  },

  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#DDE0F0',
  },

  separatorText: {
    color: '#17275B',
    fontSize: 12,
    fontWeight: '600',
  },

  registerButton: {
    height: 42,
    backgroundColor: '#E9EBFA',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  registerText: {
    color: '#17275B',
    fontSize: 14,
    fontWeight: '700',
  },

  bottomWaveOne: {
    position: 'absolute',
    bottom: -35,
    left: -35,
    width: '115%',
    height: 90,
    backgroundColor: '#E9EBFA',
    borderRadius: 100,
    transform: [{ rotate: '-5deg' }],
    zIndex: -1,
  },

  bottomWaveTwo: {
    position: 'absolute',
    bottom: -55,
    right: -40,
    width: '115%',
    height: 90,
    backgroundColor: '#DDE2FA',
    borderRadius: 100,
    transform: [{ rotate: '5deg' }],
    zIndex: -2,
  },

});
