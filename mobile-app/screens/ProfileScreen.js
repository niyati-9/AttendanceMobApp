import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AuthContext from '../contexts/AuthContext';
import AppButton from '../components/AppButton';

export default function ProfileScreen() {
  const { user, signOut } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user?.fullName || user?.username || 'User'}</Text>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email || 'Not available'}</Text>
        <Text style={styles.label}>Role</Text>
        <Text style={styles.value}>{user?.role || 'Student'}</Text>
      </View>
      <AppButton label="Logout" onPress={signOut} variant="danger" />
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
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 18,
    color: '#071A3D',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  label: {
    color: '#7B8497',
    fontSize: 13,
    textTransform: 'uppercase',
    marginTop: 12,
  },
  value: {
    fontSize: 18,
    color: '#1F2A44',
    marginTop: 4,
  },
});
