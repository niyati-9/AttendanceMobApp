import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import AppInput from '../../../components/AppInput';
import AppButton from '../../../components/AppButton';
import attendanceService from '../services/attendanceService';
import LoadingOverlay from '../../../components/LoadingOverlay';

const statusOptions = ['present', 'late', 'absent', 'informed'];

export default function ManualMarkScreen() {
  const [studentId, setStudentId] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('present');
  const [loading, setLoading] = useState(false);

  const submitMark = async () => {
    if (!studentId) {
      Alert.alert('Validation', 'Please enter a student ID.');
      return;
    }

    setLoading(true);
    try {
      await attendanceService.markAttendance({ studentId, status, notes });
      Alert.alert('Success', 'Attendance has been marked.');
      setStudentId('');
      setNotes('');
    } catch (error) {
      Alert.alert('Error', error.message || 'Could not mark attendance.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manual Attendance</Text>
      <Text style={styles.subtitle}>Mark attendance for a student using their ID.</Text>
      <AppInput label="Student ID" value={studentId} onChangeText={setStudentId} keyboardType="numeric" />
      <Text style={styles.label}>Status</Text>
      <View style={styles.statusRow}>
        {statusOptions.map((option) => (
          <AppButton
            key={option}
            label={option.charAt(0).toUpperCase() + option.slice(1)}
            onPress={() => setStatus(option)}
            variant={status === option ? 'primary' : 'outline'}
            style={styles.statusButton}
          />
        ))}
      </View>
      <AppInput label="Notes" value={notes} onChangeText={setNotes} multiline numberOfLines={3} />
      <AppButton label="Submit" onPress={submitMark} />
      {loading && <LoadingOverlay />}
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
    marginBottom: 6,
    color: '#071A3D',
  },
  subtitle: {
    marginBottom: 20,
    color: '#5F6F88',
    fontSize: 16,
  },
  label: {
    marginTop: 16,
    color: '#5F6F88',
    marginBottom: 8,
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  statusButton: {
    marginRight: 8,
    marginBottom: 8,
  },
});
