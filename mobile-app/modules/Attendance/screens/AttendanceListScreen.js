import React, { useCallback, useState, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, TouchableOpacity, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import attendanceService from '../services/attendanceService';
import LoadingOverlay from '../../../components/LoadingOverlay';
import AuthContext from '../../../contexts/AuthContext';

const getStatusStyle = (status) => {
  switch ((status || '').toLowerCase()) {
    case 'present':
      return { backgroundColor: '#DFF7EA', color: '#146C43' };
    case 'late':
      return { backgroundColor: '#FFF4D6', color: '#A65E00' };
    case 'absent':
      return { backgroundColor: '#FDE3E1', color: '#B42318' };
    default:
      return { backgroundColor: '#E4EEFF', color: '#1D4ED8' };
  }
};

const getDateRange = () => {
  const today = new Date();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(today.getDate() - 30);
  return {
    minDate: thirtyDaysAgo,
    maxDate: today
  };
};

export default function AttendanceListScreen({ route }) {
  const { user } = useContext(AuthContext);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedClassId, setSelectedClassId] = useState(route?.params?.classId || null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [classes, setClasses] = useState([]);
  const [showClassPicker, setShowClassPicker] = useState(false);

  const loadRecords = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const dateParam = selectedDate ? selectedDate.toISOString().split('T')[0] : null;
        const data = await attendanceService.fetchAttendanceList(dateParam, selectedClassId);
        setRecords(data.records || data);
      } catch (error) {
        Alert.alert('Error', error.message || 'Unable to fetch attendance records.');
      } finally {
        if (silent) {
          setRefreshing(false);
        } else {
          setLoading(false);
        }
      }
    },
    [selectedDate, selectedClassId]
  );

  const loadClasses = useCallback(async () => {
    if (user?.role === 'student') return;
    
    try {
      const dashboardData = await attendanceService.fetchDashboard();
      if (dashboardData.classes) {
        setClasses(dashboardData.classes.map(cls => ({
          id: cls.class_id,
          name: cls.class_name,
          faculty: cls.faculty,
        })));
        // Auto-select first class if none selected
        if (!selectedClassId && dashboardData.classes.length > 0) {
          setSelectedClassId(dashboardData.classes[0].class_id);
        }
      }
    } catch (error) {
      console.error('Failed to load classes:', error);
    }
  }, [user, selectedClassId]);

  useFocusEffect(
    useCallback(() => {
      loadClasses();
      loadRecords();
    }, [loadClasses, loadRecords])
  );

  const formatDate = (date) => {
    if (!date) return 'All Dates';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const clearFilters = () => {
    setSelectedDate(null);
    setSelectedClassId(null);
  };

  const renderClassPicker = () => {
    if (user?.role === 'student') return null;

    const selectedClass = classes.find(cls => cls.id === selectedClassId);

    return (
      <View style={styles.classPicker}>
        <Text style={styles.filterLabel}>Class:</Text>
        <TouchableOpacity
          style={styles.classSelector}
          onPress={() => setShowClassPicker(!showClassPicker)}
        >
          <Text style={styles.classSelectorText}>
            {selectedClass ? `${selectedClass.name} (${selectedClass.faculty})` : 'Select Class'}
          </Text>
          <Ionicons name={showClassPicker ? "chevron-up" : "chevron-down"} size={16} color="#4B5E7D" />
        </TouchableOpacity>

        {showClassPicker && (
          <View style={styles.classDropdown}>
            {classes.map((cls) => (
              <TouchableOpacity
                key={cls.id}
                style={[styles.classOption, selectedClassId === cls.id && styles.classOptionActive]}
                onPress={() => {
                  setSelectedClassId(cls.id);
                  setShowClassPicker(false);
                }}
              >
                <Text style={[styles.classOptionText, selectedClassId === cls.id && styles.classOptionTextActive]}>
                  {cls.name} ({cls.faculty})
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  };

  const renderDatePicker = () => {
    const { minDate, maxDate } = getDateRange();
    const dates = [];
    const currentDate = new Date(maxDate);

    // Generate last 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date(currentDate);
      date.setDate(currentDate.getDate() - i);
      dates.push(date);
    }

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datePicker}>
        <TouchableOpacity
          style={[styles.dateButton, !selectedDate && styles.dateButtonActive]}
          onPress={() => setSelectedDate(null)}
        >
          <Text style={[styles.dateButtonText, !selectedDate && styles.dateButtonTextActive]}>
            All Dates
          </Text>
        </TouchableOpacity>
        {dates.map((date, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.dateButton, selectedDate?.toDateString() === date.toDateString() && styles.dateButtonActive]}
            onPress={() => setSelectedDate(date)}
          >
            <Text style={[styles.dateButtonText, selectedDate?.toDateString() === date.toDateString() && styles.dateButtonTextActive]}>
              {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Attendance Records</Text>
      <Text style={styles.subtitle}>
        {user?.role === 'student'
          ? 'Your complete attendance history from the backend database.'
          : 'View attendance records by date and class.'
        }
      </Text>

      {/* Date Filter */}
      {renderDatePicker()}

      {/* Class Filter for Teachers/Admins */}
      {renderClassPicker()}

      {/* Clear Filters */}
      {(selectedDate || (selectedClassId && user?.role !== 'student')) && (
        <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
          <Ionicons name="close-circle" size={16} color="#0066CC" />
          <Text style={styles.clearButtonText}>Clear Filters</Text>
        </TouchableOpacity>
      )}

      {loading ? (
        <LoadingOverlay />
      ) : (
        <FlatList
          data={records}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          refreshing={refreshing}
          onRefresh={() => loadRecords({ silent: true })}
          renderItem={({ item }) => {
            const statusStyle = getStatusStyle(item.status);

            return (
              <View style={styles.itemCard}>
                <View style={styles.itemHeader}>
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemTitle}>
                      {user?.role === 'student' ? 'Your Attendance' : item.student_name}
                    </Text>
                    <Text style={styles.itemDate}>
                      {new Date(item.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusStyle.backgroundColor }]}>
                    <Text style={[styles.itemStatus, { color: statusStyle.color }]}>{item.status}</Text>
                  </View>
                </View>

                <View style={styles.itemDetails}>
                  {item.check_in_time && (
                    <Text style={styles.itemDetail}>
                      <Ionicons name="time-outline" size={14} color="#4B5E7D" /> Check-in: {item.check_in_time}
                    </Text>
                  )}
                  {item.is_face_recognized !== undefined && (
                    <Text style={styles.itemDetail}>
                      <Ionicons name="camera-outline" size={14} color="#4B5E7D" /> Face Recognition: {item.is_face_recognized ? 'Yes' : 'No'}
                    </Text>
                  )}
                  {item.confidence && (
                    <Text style={styles.itemDetail}>
                      <Ionicons name="checkmark-circle-outline" size={14} color="#4B5E7D" /> Confidence: {Math.round(item.confidence * 100)}%
                    </Text>
                  )}
                </View>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="document-outline" size={48} color="#B0B8C4" />
              <Text style={styles.emptyText}>
                {selectedDate
                  ? `No attendance records found for ${formatDate(selectedDate)}.`
                  : 'No attendance records found.'
                }
              </Text>
              <Text style={styles.emptySubtext}>Pull down to refresh or try a different date.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FBFF',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 6,
    color: '#071A3D',
  },
  subtitle: {
    fontSize: 16,
    color: '#5F6F88',
    marginBottom: 16,
  },
  datePicker: {
    marginBottom: 16,
  },
  classPicker: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5E7D',
    marginBottom: 8,
  },
  classSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E1E5E9',
  },
  classSelectorText: {
    fontSize: 16,
    color: '#071A3D',
    fontWeight: '500',
  },
  classDropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#E1E5E9',
    maxHeight: 200,
  },
  classOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  classOptionActive: {
    backgroundColor: '#F0F7FF',
  },
  classOptionText: {
    fontSize: 16,
    color: '#071A3D',
  },
  classOptionTextActive: {
    color: '#0066CC',
    fontWeight: '600',
  },
  dateButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E1E5E9',
  },
  dateButtonActive: {
    backgroundColor: '#0066CC',
    borderColor: '#0066CC',
  },
  dateButtonText: {
    fontSize: 14,
    color: '#4B5E7D',
    fontWeight: '500',
  },
  dateButtonTextActive: {
    color: '#FFFFFF',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F0F7FF',
    borderRadius: 16,
  },
  clearButtonText: {
    fontSize: 14,
    color: '#0066CC',
    fontWeight: '500',
    marginLeft: 4,
  },
  list: {
    paddingBottom: 24,
  },
  itemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0B1F3A',
    marginBottom: 4,
  },
  itemDate: {
    fontSize: 14,
    color: '#7B8497',
    fontWeight: '500',
  },
  itemStatus: {
    fontSize: 14,
    fontWeight: '700',
  },
  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  itemDetails: {
    borderTopWidth: 1,
    borderTopColor: '#F0F2F5',
    paddingTop: 12,
  },
  itemDetail: {
    color: '#4B5E7D',
    marginBottom: 6,
    fontSize: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#7B8497',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#B0B8C4',
    textAlign: 'center',
  },
});
