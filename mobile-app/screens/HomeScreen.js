import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import ModuleCard from '../components/ModuleCard';

const modules = [
  {
    id: 'attendance',
    title: 'Attendance',
    subtitle: 'Track attendance, live records, and reports',
    screen: 'AttendanceModule',
    icon: 'checkmark-done-circle-outline',
    accent: '#0D8A5F',
    background: '#E8FFF5',
  },
  {
    id: 'library',
    title: 'Library',
    subtitle: 'Borrow books and follow your reading list',
    screen: 'LibraryModule',
    icon: 'library-outline',
    accent: '#A35518',
    background: '#FFF1E2',
  },
  {
    id: 'eventify',
    title: 'Eventify',
    subtitle: 'Campus events, clubs, and updates',
    screen: 'EventifyModule',
    icon: 'sparkles-outline',
    accent: '#7A2E9B',
    background: '#F7EAFF',
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Super App Modules</Text>
      <Text style={styles.subtitle}>Choose one of your three child apps to continue.</Text>
      <FlatList
        data={modules}
        keyExtractor={(item) => item.id}
        numColumns={1}
        renderItem={({ item }) => (
          <ModuleCard
            title={item.title}
            description={item.subtitle}
            icon={item.icon}
            accent={item.accent}
            background={item.background}
            onPress={() => navigation.navigate(item.screen)}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8FBFF',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
    color: '#071A3D',
  },
  subtitle: {
    color: '#5F6F88',
    marginBottom: 20,
    fontSize: 16,
  },
  list: {
    paddingBottom: 24,
  },
});
