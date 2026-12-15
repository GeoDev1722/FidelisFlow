
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList }  from '../screems/navigation/ClassesStack';

// Tipos de datos
interface Student {
  id: number;
  name: string;
  attended: boolean;
  studied: boolean;
}

interface ClassData {
  id: number;
  name: string;
  teacher: string;
  description: string;
  totalStudents: number;
  attendance: number;
  study: number;
  students: Student[];
}

// Datos de ejemplo
const classes: ClassData[] = [
  {
    id: 1,
    name: 'Jóvenes 1',
    teacher: 'Juan Pérez',
    description: 'Clase de jóvenes',
    totalStudents: 5,
    attendance: 80,
    study: 60,
    students: [
      { id: 1, name: 'Carlos Rodríguez', attended: true, studied: true },
      { id: 2, name: 'María González', attended: true, studied: true },
      { id: 3, name: 'Andrés Martínez', attended: true, studied: false },
      { id: 4, name: 'Daniel Ramírez', attended: true, studied: false },
      { id: 5, name: 'Laura Gómez', attended: false, studied: false },
    ],
  },
  {
    id: 2,
    name: 'Jóvenes 2',
    teacher: 'María González',
    description: 'Clase de jóvenes',
    totalStudents: 3,
    attendance: 67,
    study: 33,
    students: [
      { id: 6, name: 'Pedro López', attended: true, studied: true },
      { id: 7, name: 'Ana Torres', attended: true, studied: false },
      { id: 8, name: 'David Castro', attended: false, studied: false },
    ],
  },
];

// Props de navegación
export type Props = NativeStackScreenProps<
  RootStackParamList,
  'ClassDetail'
>;

export default function ClassDetailScreen({ route, navigation }: Props) {
  const { classId } = route.params;

  // Buscar la clase seleccionada
  const selectedClass = classes.find(
    item => item.id === classId
  );

  if (!selectedClass) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>
          Clase no encontrada
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Información principal */}
        <View style={styles.header}>

          <View style={styles.classIcon}>
            <Text style={styles.classIconText}>ES</Text>
          </View>

          <Text style={styles.className}>
            {selectedClass.name}
          </Text>

          <Text style={styles.classDescription}>
            {selectedClass.description}
          </Text>

          <Text style={styles.teacherName}>
            Maestro: {selectedClass.teacher}
          </Text>

        </View>

        {/* Estadísticas */}
        <View style={styles.statsContainer}>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {selectedClass.totalStudents}
            </Text>
            <Text style={styles.statLabel}>
              Alumnos
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {selectedClass.attendance}%
            </Text>
            <Text style={styles.statLabel}>
              Asistencia
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {selectedClass.study}%
            </Text>
            <Text style={styles.statLabel}>
              Estudio
            </Text>
          </View>

        </View>

        {/* Listado de alumnos */}
        <View style={styles.studentsSection}>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Alumnos de la clase
            </Text>

            <Text style={styles.studentCount}>
              {selectedClass.students.length} alumnos
            </Text>
          </View>

          {selectedClass.students.map((student) => (

            <TouchableOpacity
              key={student.id}
              style={styles.studentCard}
              activeOpacity={0.7}
            >

              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {student.name.charAt(0)}
                </Text>
              </View>

              <View style={styles.studentInfo}>
                <Text style={styles.studentName}>
                  {student.name}
                </Text>

                <View style={styles.statusContainer}>

                  <Text
                    style={[
                      styles.statusText,
                      student.attended
                        ? styles.statusSuccess
                        : styles.statusDanger,
                    ]}
                  >
                    {student.attended ? 'Asistió' : 'No asistió'}
                  </Text>

                  <Text
                    style={[
                      styles.statusText,
                      student.studied
                        ? styles.statusSuccess
                        : styles.statusWarning,
                    ]}
                  >
                    {student.studied ? 'Estudió' : 'No estudió'}
                  </Text>

                </View>
              </View>

              <Text style={styles.arrow}>
                ›
              </Text>

            </TouchableOpacity>

          ))}

        </View>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  header: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  classIcon: {
    width: 75,
    height: 75,
    borderRadius: 22,
    backgroundColor: '#E9EEFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  classIconText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#263F8C',
  },

  className: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#18264B',
  },

  classDescription: {
    fontSize: 14,
    color: '#8992A5',
    marginTop: 5,
  },

  teacherName: {
    fontSize: 14,
    color: '#52617D',
    marginTop: 10,
  },

  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginTop: 20,
    gap: 10,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: 'center',
    elevation: 2,
  },

  statNumber: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#263F8C',
  },

  statLabel: {
    fontSize: 12,
    color: '#8992A5',
    marginTop: 5,
  },

  studentsSection: {
    padding: 20,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#18264B',
  },

  studentCount: {
    fontSize: 12,
    color: '#8992A5',
  },

  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 1,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: '#E9EEFC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263F8C',
  },

  studentInfo: {
    flex: 1,
    marginLeft: 12,
  },

  studentName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#26334F',
    marginBottom: 6,
  },

  statusContainer: {
    flexDirection: 'row',
    gap: 8,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },

  statusSuccess: {
    color: '#16A36A',
  },

  statusDanger: {
    color: '#E05252',
  },

  statusWarning: {
    color: '#D99A32',
  },

  arrow: {
    fontSize: 25,
    color: '#A0A9B9',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#26334F',
  },

});
