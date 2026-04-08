import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import attendanceService from '../services/attendanceService';
import LoadingOverlay from '../../../components/LoadingOverlay';
import AppButton from '../../../components/AppButton';

const metricStyles = {
  present: { backgroundColor: '#DFF7EA', labelColor: '#0F5132', valueColor: '#146C43' },
  late: { backgroundColor: '#FFF4D6', labelColor: '#8A5A00', valueColor: '#A65E00' },
  absent: { backgroundColor: '#FDE3E1', labelColor: '#8F1D18', valueColor: '#B42318' },
  records: { backgroundColor: '#E4EEFF', labelColor: '#163B6B', valueColor: '#1D4ED8' },
};

const getAttendanceRecordCount = (dashboard) =>
  dashboard?.attendance_records ??
  dashboard?.attendance_record ??
  dashboard?.total_records ??
  dashboard?.records_count ??
  [dashboard?.present, dashboard?.late, dashboard?.absent]
    .map((value) => Number(value) || 0)
    .reduce((sum, value) => sum + value, 0);

const buildSummaryFromRecords = (records = []) => {
  const summary = {
    present: 0,
    late: 0,
    absent: 0,
    attendance_records: records.length,
  };

  records.forEach((record) => {
    const status = (record?.status || record?.status_display || '').toString().toLowerCase();
    if (status === 'present') summary.present += 1;
    if (status === 'late') summary.late += 1;
    if (status === 'absent') summary.absent += 1;
  });

  return summary;
};

const toPercentage = (value, total) => {
  if (!total) return '0%';
  return `${Math.round((value / total) * 100)}%`;
};

const getAttendanceRecordPercentage = (dashboard) => {
  const total = getAttendanceRecordCount(dashboard);
  const attended = (Number(dashboard?.present) || 0) + (Number(dashboard?.late) || 0);
  return toPercentage(attended, total);
};

export default function DashboardScreen({ navigation }) {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboard = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const dashboardData = await attendanceService.fetchDashboard();
        setDashboard(dashboardData);
      } catch (error) {
        Alert.alert('Error', error.message || 'Unable to fetch dashboard data.');
      } finally {
        if (silent) {
          setRefreshing(false);
        } else {
          setLoading(false);
        }
      }
    },
    []
  );

  useFocusEffect(
    useCallback(() => {
      loadDashboard();
    }, [loadDashboard])
  );

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => loadDashboard({ silent: true })} />}
    >
      <Text style={styles.title}>Attendance Dashboard</Text>
      <Text style={styles.subtitle}>Your live attendance summary from the backend database.</Text>
      {loading ? (
        <LoadingOverlay />
      ) : !dashboard ? (
        <View style={styles.card}>
          <Text style={styles.emptyText}>No dashboard data available. Pull down to refresh.</Text>
        </View>
      ) : (
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={[styles.metricBox, { backgroundColor: metricStyles.present.backgroundColor }]}>
              <Text style={[styles.metricLabel, { color: metricStyles.present.labelColor }]}>Present</Text>
              <Text style={[styles.metricValue, { color: metricStyles.present.valueColor }]}>{dashboard.present_days ?? dashboard.present ?? 0}</Text>
            </View>
            <View style={[styles.metricBox, { backgroundColor: metricStyles.late.backgroundColor }]}>
              <Text style={[styles.metricLabel, { color: metricStyles.late.labelColor }]}>Late</Text>
              <Text style={[styles.metricValue, { color: metricStyles.late.valueColor }]}>{dashboard.late_days ?? dashboard.late ?? 0}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={[styles.metricBox, { backgroundColor: metricStyles.absent.backgroundColor }]}>
              <Text style={[styles.metricLabel, { color: metricStyles.absent.labelColor }]}>Absent</Text>
              <Text style={[styles.metricValue, { color: metricStyles.absent.valueColor }]}>{dashboard.absent_days ?? dashboard.absent ?? 0}</Text>
            </View>
            <View style={[styles.metricBox, { backgroundColor: metricStyles.records.backgroundColor }]}>
              <Text style={[styles.metricLabel, { color: metricStyles.records.labelColor }]}>Attendance %</Text>
              <Text style={[styles.metricValue, { color: metricStyles.records.valueColor }]}>
                {dashboard.attendance_percentage ?? '0'}%
              </Text>
            </View>
          </View>
        </View>
      )}
      <AppButton label="View Attendance Records" onPress={() => navigation.navigate('AttendanceRecords')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F8FBFF',
  },
  emptyText: {
    fontSize: 16,
    color: '#7B8497',
    textAlign: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#071A3D',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#5F6F88',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  metricBox: {
    width: '48%',
    backgroundColor: '#F7FBFF',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  metricLabel: {
    color: '#5F6F88',
    marginBottom: 10,
  },
  metricValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#071A3D',
  },
});
