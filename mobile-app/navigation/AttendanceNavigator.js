import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../modules/Attendance/screens/DashboardScreen';
import AttendanceListScreen from '../modules/Attendance/screens/AttendanceListScreen';

const Stack = createNativeStackNavigator();

export default function AttendanceNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AttendanceDashboard" component={DashboardScreen} options={{ title: 'Attendance' }} />
      <Stack.Screen name="AttendanceRecords" component={AttendanceListScreen} options={{ title: 'Attendance Records' }} />
    </Stack.Navigator>
  );
}
