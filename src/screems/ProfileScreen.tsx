
import React, { useMemo, useState } from 'react';
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../screems/navigation/ClassesStack';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';



import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { StatusBar } from 'expo-status-bar';

// MODELO DE CLASE
interface Clase {
  id: number;
  nombre: string;
  maestro: string;
  miembros: number;
  asistencia: number;
  desempeno: string;
  color: string;
}

// PROPS
interface HomeScreenProps {
  onSelectClass?: (clase: Clase) => void;
}

// DATOS DE PRUEBA
const clasesIniciales: Clase[] = [
  {
    id: 1,
    nombre: 'Clase Jóvenes',
    maestro: 'Prof. David Rojas',
    miembros: 45,
    asistencia: 100,
    desempeno: 'Excelente',
    color: '#4B36C9',
  },
  {
    id: 2,
    nombre: 'Clase Adultos 1',
    maestro: 'Prof. María López',
    miembros: 38,
    asistencia: 88,
    desempeno: 'Bueno',
    color: '#3479DC',
  },
  {
    id: 3,
    nombre: 'Clase Adultos 2',
    maestro: 'Prof. Carlos Pérez',
    miembros: 37,
    asistencia: 92,
    desempeno: 'Excelente',
    color: '#8248D8',
  },
];

export default function HomeScreen({
  onSelectClass,
}: HomeScreenProps) {
  const [busqueda, setBusqueda] = useState('');

  // CALCULAR ESTADÍSTICAS
  const totalMiembros = clasesIniciales.reduce(
    (total, clase) => total + clase.miembros,
    0
  );

  const asistenciaPromedio = Math.round(
    clasesIniciales.reduce(
      (total, clase) => total + clase.asistencia,
      0
    ) / clasesIniciales.length
  );

  // FILTRAR CLASES
  const clasesFiltradas = useMemo(
    () =>
      clasesIniciales.filter((clase) =>
        clase.nombre.toLowerCase().includes(busqueda.toLowerCase())
      ),
    [busqueda]
  );

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();


  // COMPONENTE TARJETA DE CLASE
  const renderClase = (clase: Clase) => (
    <TouchableOpacity
      key={clase.id}
      style={styles.classCard}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('ClassDetail', {classId: clase.id})}>
      <View
        style={[
          styles.classIconContainer,
          { backgroundColor: `${clase.color}18` },
        ]}
      >
        <Ionicons
          name="people"
          size={43}
          color={clase.color}
        />
      </View>

      <View style={styles.classInfo}>
        <Text style={styles.className}>
          {clase.nombre}
        </Text>

        <Text style={styles.teacherName}>
          Maestro: {clase.maestro}
        </Text>

        <View style={styles.classMetrics}>
          <View style={styles.metric}>
            <Ionicons
              name="people"
              size={17}
              color="#192B68"
            />

            <Text style={styles.metricValue}>
              {clase.miembros}
            </Text>

            <Text style={styles.metricLabel}>
              Miembros
            </Text>
          </View>

          <View style={styles.metricDivider} />

          <View style={styles.metric}>
            <Ionicons
              name="calendar-outline"
              size={17}
              color="#192B68"
            />

            <Text style={styles.metricValue}>
              {clase.asistencia}%
            </Text>

            <Text style={styles.metricLabel}>
              Asistencia
            </Text>
          </View>

          <View style={styles.metricDivider} />

          <View style={styles.metric}>
            <Ionicons
              name="bar-chart"
              size={17}
              color="#192B68"
            />

            <Text style={styles.metricValue}>
              {clase.desempeno}
            </Text>

            <Text style={styles.metricLabel}>
              Desempeño
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.arrowButton}>
        <Ionicons
          name="chevron-forward"
          size={25}
          color="#FFFFFF"
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.container}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* HEADER */}
          <View style={styles.header}>

            <View style={styles.headerTop}>
              

              

              <TouchableOpacity style={styles.notificationButton}>
                <Ionicons
                  name="notifications-outline"
                  size={27}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
            </View>

            {/* INFORMACIÓN DEL MAESTRO */}
            <View style={styles.teacherContainer}>
              <View style={styles.avatar}>
                <Ionicons
                  name="person"
                  size={48}
                  color="#3526A8"
                />
              </View>

              <View>
                <Text style={styles.teacherTitle}>
                  Prof. David Rojas
                </Text>

                <Text style={styles.teacherSubtitle}>
                  Maestro de Escuela Sabática
                </Text>
              </View>
            </View>

            <View style={styles.wave} />

          </View>

          {/* CONTENIDO PRINCIPAL */}
          <View style={styles.content}>

            {/* RESUMEN GENERAL */}
            <View style={styles.summaryCard}>

              <View style={styles.summaryHeader}>

                <View style={styles.sectionTitleContainer}>
                  <Ionicons
                    name="people"
                    size={30}
                    color="#3928B5"
                  />

                  <Text style={styles.summaryTitle}>
                    Resumen General
                  </Text>
                </View>

                <View style={styles.periodButton}>
                  <Ionicons
                    name="calendar-outline"
                    size={17}
                    color="#192B68"
                  />

                  <Text style={styles.periodText}>
                    Este Trimestre
                  </Text>

                  <Ionicons
                    name="chevron-down"
                    size={15}
                    color="#192B68"
                  />
                </View>

              </View>

              <View style={styles.statsContainer}>

                <View style={styles.stat}>
                  <Ionicons
                    name="people"
                    size={28}
                    color="#3928B5"
                  />

                  <Text style={styles.statNumber}>
                    {clasesIniciales.length}
                  </Text>

                  <Text style={styles.statLabel}>
                    Clases
                  </Text>
                </View>

                <View style={styles.statDivider} />

                <View style={styles.stat}>
                  <Ionicons
                    name="people"
                    size={28}
                    color="#192B68"
                  />

                  <Text style={styles.statNumber}>
                    {totalMiembros}
                  </Text>

                  <Text style={styles.statLabel}>
                    Miembros Totales
                  </Text>
                </View>

                <View style={styles.statDivider} />

                <View style={styles.stat}>
                  <Ionicons
                    name="checkmark-circle"
                    size={30}
                    color="#239653"
                  />

                  <Text style={styles.statNumber}>
                    {asistenciaPromedio}%
                  </Text>

                  <Text style={styles.statLabel}>
                    Asistencia Promedio
                  </Text>
                </View>

              </View>
            </View>

            {/* TÍTULO MIS CLASES */}
            <View style={styles.classesHeader}>
              <View style={styles.sectionTitleContainer}>
                <Ionicons
                  name="people"
                  size={31}
                  color="#3928B5"
                />

                <Text style={styles.classesTitle}>
                  Mis Clases
                </Text>
              </View>
            </View>

            {/* BUSCADOR */}
            <View style={styles.searchContainer}>
              <Ionicons
                name="search"
                size={21}
                color="#394B91"
              />

              <TextInput
                style={styles.searchInput}
                placeholder="Buscar clase..."
                placeholderTextColor="#7982A5"
                value={busqueda}
                onChangeText={setBusqueda}
              />
            </View>

            {/* LISTA DE CLASES */}
            <View style={styles.classesList}>

              {clasesFiltradas.map(renderClase)}

              {clasesFiltradas.length === 0 && (
                <Text style={styles.emptyText}>
                  No se encontraron clases.
                </Text>
              )}

            </View>

          </View>
        </ScrollView>

      </View>
    </SafeAreaView>
  );
}

// ESTILOS
const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#101D49',
  },

  container: {
    flex: 1,
    backgroundColor: '#F5F6FF',
  },

  scrollContent: {
    paddingBottom: 20,
  },

  // HEADER
  header: {
    backgroundColor: '#101D49',
    paddingHorizontal: 25,
    paddingTop: 40,
    paddingBottom: 40,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
  },

headerTop: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-end',
},
  notificationButton: {
    width: 40,
    height: 30, 

  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  logoTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  logoSubtitle: {
    color: '#FFFFFF',
    fontSize: 11,
  },

  teacherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 15,
  },

  avatar: {
    width: 78,
    height: 78,
    borderRadius: 40,
    backgroundColor: '#DCD8FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  teacherTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  teacherSubtitle: {
    color: '#B9C5E8',
    fontSize: 13,
    marginTop: 4,
  },

  wave: {
    position: 'absolute',
    height: 90,
    width: '120%',
    bottom: -65,
    left: -20,
    borderRadius: 100,
    backgroundColor: '#293B83',
    transform: [{ rotate: '-5deg' }],
  },

  // CONTENIDO
  content: {

  width: '100%',
  height: 'auto',
  borderRadius: 24,
  paddingHorizontal: 12,
    backgroundColor: '#E4E7FA',
    marginTop: -20,
    paddingTop: 4,
    
     
   
  },

  // RESUMEN GENERAL
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    padding: 17,
    elevation: 5,
    shadowColor: '#263A91',
    shadowOpacity: 0.10,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    borderWidth: 1,
    borderColor: '#E4E7FA',
  },

  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    
  },

  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  summaryTitle: {
    color: '#15245B',
    fontSize: 17,
    fontWeight: 'bold',
  },

  periodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: '#D9DDF2',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },

  periodText: {
    color: '#192B68',
    fontSize: 11,
    fontWeight: '600',
  },

  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },

  statNumber: {
    color: '#101D49',
    fontSize: 25,
    fontWeight: 'bold',
  },

  statLabel: {
    color: '#29365F',
    fontSize: 11,
    textAlign: 'center',
  },

  statDivider: {
    width: 1,
    height: 75,
    backgroundColor: '#C9CEED',
  },

  // MIS CLASES
  classesHeader: {
    marginTop: 27,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  classesTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#15245B',
  },

  // BUSCADOR
  searchContainer: {
    height: 45,
    backgroundColor: '#E9ECFA',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 15,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    color: '#15245B',
    fontSize: 14,
    paddingVertical: 0,
  },

  // TARJETAS
  classesList: {
    gap: 12,
  },

  classCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#E8EAF7',
    elevation: 4,
    shadowColor: '#263A91',
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  classIconContainer: {
    width: 88,
    height: 88,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  classInfo: {
    flex: 1,
    minWidth: 0,
  },

  className: {
    color: '#101D49',
    fontSize: 16,
    fontWeight: 'bold',
  },

  teacherName: {
    color: '#192B68',
    fontSize: 11,
    marginTop: 3,
  },

  classMetrics: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 13,
  },

  metric: {
    alignItems: 'center',
    flex: 1,
    gap: 2,
  },

  metricValue: {
    color: '#101D49',
    fontSize: 11,
    fontWeight: 'bold',
  },

  metricLabel: {
    color: '#4A557A',
    fontSize: 9,
    textAlign: 'center',
  },

  metricDivider: {
    height: 32,
    width: 1,
    backgroundColor: '#C9CEED',
  },

  arrowButton: {
    width: 39,
    height: 39,
    borderRadius: 25,
    backgroundColor: '#3526A8',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    textAlign: 'center',
    color: '#7982A5',
    padding: 25,
  },

  // NAVEGACIÓN INFERIOR
  bottomNavigation: {
    height: 72,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7F3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 5,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    height: '100%',
  },

  navText: {
    color: '#192B68',
    fontSize: 11,
  },

  activeNavText: {
    color: '#3928C9',
    fontSize: 11,
    fontWeight: 'bold',
  },

  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 55,
    height: 3,
    borderRadius: 5,
    backgroundColor: '#3928C9',
  },

});
