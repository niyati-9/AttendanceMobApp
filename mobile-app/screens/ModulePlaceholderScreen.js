import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ModulePlaceholderScreen({ route }) {
  const title = route.name === 'LibraryModule' ? 'Library' : route.name === 'EventifyModule' ? 'Eventify' : route.name;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>
        This module is ready as a child app inside the Super App. The Attendance module is fully connected, and this space can be expanded next.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FBFF',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#071A3D',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#5F6F88',
    textAlign: 'center',
  },
});
